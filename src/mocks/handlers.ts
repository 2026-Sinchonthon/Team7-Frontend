import { http, HttpResponse } from 'msw'

import type {
  GroupBuy,
  GroupBuyDetail,
  GroupBuyStatus,
  MyOrder,
  OrderItem,
  Paginated,
  User,
} from '@/types'

import { mockGroupBuys, mockOrders } from './data'

/** 인메모리 저장소 (새로고침하면 초기화) */
const store: GroupBuyDetail[] = mockGroupBuys.map((g) => ({ ...g }))
const orders: MyOrder[] = mockOrders.map((o) => ({ ...o }))

const orderSummary = (items: OrderItem[] = []): string => {
  if (items.length === 0) return '주문 1건'
  const [first, ...rest] = items
  return rest.length ? `${first.name} 외 ${rest.length}개` : first.name
}

const currentUser: User = {
  id: 'u-2',
  nickname: '배고픈현우',
  email: 'hyunwoo@example.com',
  campus: '신촌',
  createdAt: new Date().toISOString(),
}

const toListItem = (detail: GroupBuyDetail): GroupBuy => {
  const { description, participants, ...listItem } = detail
  void description
  void participants
  return listItem
}

/** `${groupBuyId}:${userId}` 형태로 결제 완료를 기록 */
const paidKeys = new Set<string>()

/** 현재 사용자 기준 파생 필드를 채워 상세 응답을 만듭니다. */
const detailResponse = (g: GroupBuyDetail) =>
  HttpResponse.json({
    ...g,
    joined: g.participants.some((p) => p.userId === currentUser.id),
    paid: paidKeys.has(`${g.id}:${currentUser.id}`),
  })

const notFound = () =>
  HttpResponse.json({ message: '공구를 찾을 수 없어요.' }, { status: 404 })

export const handlers = [
  http.get('/api/group-buys', ({ request }) => {
    const url = new URL(request.url)
    const status = url.searchParams.get('status') as GroupBuyStatus | null
    const keyword = url.searchParams.get('keyword')?.trim().toLowerCase()
    const size = Number(url.searchParams.get('size') ?? 20)
    const page = Number(url.searchParams.get('page') ?? 0)

    let items = store.map(toListItem)
    if (status) items = items.filter((g) => g.status === status)
    if (keyword) {
      items = items.filter(
        (g) =>
          g.title.toLowerCase().includes(keyword) ||
          g.storeName.toLowerCase().includes(keyword),
      )
    }

    const start = page * size
    const body: Paginated<GroupBuy> = {
      items: items.slice(start, start + size),
      page,
      size,
      totalPages: Math.max(1, Math.ceil(items.length / size)),
      totalElements: items.length,
    }
    return HttpResponse.json(body)
  }),

  http.get('/api/group-buys/:id', ({ params }) => {
    const found = store.find((g) => g.id === params.id)
    return found ? detailResponse(found) : notFound()
  }),

  http.post('/api/group-buys', async ({ request }) => {
    const payload = (await request.json()) as Partial<GroupBuyDetail>
    const created: GroupBuyDetail = {
      id: `gb-${Date.now()}`,
      title: payload.title ?? '새 공구',
      storeName: payload.storeName ?? '',
      category: payload.category ?? '',
      status: 'OPEN',
      deliveryFee: payload.deliveryFee ?? 0,
      minOrderAmount: payload.minOrderAmount ?? 0,
      currentAmount: 0,
      capacity: payload.capacity ?? 4,
      participantCount: 1,
      meetupPlace: payload.meetupPlace ?? '',
      likeCount: 0,
      liked: false,
      deadline: payload.deadline ?? new Date().toISOString(),
      createdAt: new Date().toISOString(),
      orderNo: String(Date.now()).slice(-10).padStart(10, '0'),
      host: { id: currentUser.id, nickname: currentUser.nickname },
      description: payload.description ?? '',
      storeDescription: payload.storeDescription ?? '',
      storeImageUrl: payload.storeImageUrl,
      menu: payload.menu ?? [],
      participants: [
        {
          userId: currentUser.id,
          nickname: currentUser.nickname,
          amount: 0,
          joinedAt: new Date().toISOString(),
        },
      ],
    }
    store.unshift(created)
    return HttpResponse.json(created, { status: 201 })
  }),

  http.post('/api/group-buys/:id/join', async ({ params, request }) => {
    const found = store.find((g) => g.id === params.id)
    if (!found) return notFound()
    const { amount = 0 } = (await request.json()) as { amount?: number }

    if (!found.participants.some((p) => p.userId === currentUser.id)) {
      found.participants.push({
        userId: currentUser.id,
        nickname: currentUser.nickname,
        amount,
        joinedAt: new Date().toISOString(),
      })
      found.participantCount = found.participants.length
      found.currentAmount += amount
    }
    return detailResponse(found)
  }),

  http.post('/api/group-buys/:id/order', async ({ params, request }) => {
    const found = store.find((g) => g.id === params.id)
    if (!found) return notFound()

    const { items = [] } = (await request.json()) as { items?: OrderItem[] }
    const amount = items.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0,
    )

    const me = found.participants.find((p) => p.userId === currentUser.id)
    if (me) {
      found.currentAmount += amount - me.amount
      me.amount = amount
      me.items = items
    } else {
      found.participants.push({
        userId: currentUser.id,
        nickname: currentUser.nickname,
        amount,
        items,
        joinedAt: new Date().toISOString(),
      })
      found.currentAmount += amount
    }
    found.participantCount = found.participants.length
    paidKeys.delete(`${found.id}:${currentUser.id}`)
    return detailResponse(found)
  }),

  http.post('/api/group-buys/:id/pay', ({ params }) => {
    const found = store.find((g) => g.id === params.id)
    if (!found) return notFound()
    paidKeys.add(`${found.id}:${currentUser.id}`)

    const me = found.participants.find((p) => p.userId === currentUser.id)
    if (me) {
      const existing = orders.find((o) => o.groupBuyId === found.id)
      const summary = orderSummary(me.items)
      if (existing) {
        Object.assign(existing, {
          amount: me.amount,
          summary,
          status: 'REQUESTED' as const,
          orderedAt: new Date().toISOString(),
        })
      } else {
        orders.unshift({
          id: `o-${Date.now()}`,
          groupBuyId: found.id,
          storeName: found.storeName,
          summary,
          amount: me.amount,
          status: 'REQUESTED',
          orderedAt: new Date().toISOString(),
        })
      }
    }
    return detailResponse(found)
  }),

  http.get('/api/orders', () => HttpResponse.json(orders)),

  http.get('/api/orders/:orderId', ({ params }) => {
    const found = orders.find((o) => o.id === params.orderId)
    return found
      ? HttpResponse.json(found)
      : HttpResponse.json(
          { message: '주문을 찾을 수 없어요.' },
          { status: 404 },
        )
  }),

  http.post('/api/group-buys/:id/leave', ({ params }) => {
    const found = store.find((g) => g.id === params.id)
    if (!found) return notFound()

    const me = found.participants.find((p) => p.userId === currentUser.id)
    if (me) {
      found.participants = found.participants.filter(
        (p) => p.userId !== currentUser.id,
      )
      found.participantCount = found.participants.length
      found.currentAmount = Math.max(0, found.currentAmount - me.amount)
    }
    return detailResponse(found)
  }),

  http.post('/api/auth/login', () =>
    HttpResponse.json({ user: currentUser, accessToken: 'mock-access-token' }),
  ),

  http.post('/api/auth/signup', async ({ request }) => {
    const { nickname = '새친구', email = '' } = (await request.json()) as {
      nickname?: string
      email?: string
    }
    return HttpResponse.json({
      user: { ...currentUser, nickname, email },
      accessToken: 'mock-access-token',
    })
  }),

  http.get('/api/auth/me', () => HttpResponse.json(currentUser)),
]
