import { http, HttpResponse } from 'msw'

import {
  ALLOWED_UNIVERSITIES,
  type LoginPayload,
  type StoreSignupPayload,
  type StudentSignupPayload,
} from '@/features/auth/api'
import type { MemberRole } from '@/stores/authStore'
import type {
  GroupBuy,
  GroupBuyDetail,
  GroupBuyStatus,
  MyOrder,
  OrderItem,
  OwnerSlot,
  Paginated,
  User,
} from '@/types'

import { mockGroupBuys, mockOrders, mockOwnerSlots } from './data'

/** 인메모리 저장소 (새로고침하면 초기화) */
const store: GroupBuyDetail[] = mockGroupBuys.map((g) => ({ ...g }))
const orders: MyOrder[] = mockOrders.map((o) => ({ ...o }))
const ownerSlots: OwnerSlot[] = mockOwnerSlots.map((s) => ({ ...s }))

interface MockMember {
  memberId: number
  loginId: string
  password: string
  role: MemberRole
  storeId?: number
  storeName?: string
  university?: string
  nickname?: string
  phoneNumber?: string
}

const members: MockMember[] = [
  {
    memberId: 1,
    loginId: 'student1',
    password: 'test1234',
    role: 'STUDENT',
    university: '연세대학교',
    nickname: '배고픈현우',
  },
  {
    memberId: 2,
    loginId: 'store1',
    password: 'test1234',
    role: 'STORE',
    storeId: 1,
    storeName: '환한식당',
  },
]

const envelopeOk = (result?: unknown) =>
  HttpResponse.json({
    isSuccess: true,
    code: 'COMMON200',
    message: '요청이 성공했습니다.',
    ...(result === undefined ? {} : { result }),
  })

const envelopeFail = (status: number, code: string, message: string) =>
  HttpResponse.json({ isSuccess: false, code, message }, { status })

const pad = (n: number) => String(n).padStart(2, '0')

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

/** storeId → 가게명 (사장 회원 정보에서) */
const storeNameOf = (storeId: number) =>
  members.find((m) => m.storeId === storeId)?.storeName ?? '가게'

/**
 * 사장이 만든 모집 슬롯을 학생 홈 카드(Recruitment)로 변환.
 * groupbuy id(1,2,3…)와 겹치지 않게 slotId 에 오프셋을 더한다.
 */
const SLOT_RECRUITMENT_OFFSET = 10000
const slotToRecruitment = (s: OwnerSlot) => ({
  recruitmentId: SLOT_RECRUITMENT_OFFSET + s.slotId,
  restaurantId: s.storeId,
  restaurantName: storeNameOf(s.storeId),
  imageUrl: undefined,
  participantCount: s.currentParticipantCount,
  targetParticipantCount: s.targetParticipantCount,
  orderDeadlineAt: s.deadlineAt,
})

export const handlers = [
  // 홈 화면 공구 카드 목록 (기존 목 공구 + 사장이 만든 모집 중 슬롯)
  http.get('/api/v1/recruitments', () =>
    envelopeOk([
      ...store
        .filter((g) => g.status === 'OPEN')
        .map((g) => ({
          recruitmentId: Number(g.id),
          restaurantId: Number(g.id) + 100,
          restaurantName: g.storeName,
          imageUrl: g.storeImageUrl,
          participantCount: g.participantCount,
          targetParticipantCount: g.capacity,
          orderDeadlineAt: g.deadline,
        })),
      ...ownerSlots
        .filter((s) => s.status === 'RECRUITING')
        .map(slotToRecruitment),
    ]),
  ),

  // 가게 상세 조회 (메인 카드 클릭 시)
  http.get('/api/v1/recruitments/:recruitmentId', ({ params }) => {
    const id = Number(params.recruitmentId)

    // 사장이 만든 슬롯에서 온 카드
    if (id >= SLOT_RECRUITMENT_OFFSET) {
      const slot = ownerSlots.find(
        (s) => s.slotId === id - SLOT_RECRUITMENT_OFFSET,
      )
      if (!slot) {
        return envelopeFail(404, 'RECRUITMENT404', '가게를 찾을 수 없어요.')
      }
      return envelopeOk({
        recruitmentId: id,
        storeName: storeNameOf(slot.storeId),
        description: slot.content,
        menus: [], // 슬롯에는 메뉴 정보가 없음
      })
    }

    const found = store.find((g) => g.id === params.recruitmentId)
    if (!found) {
      return envelopeFail(404, 'RECRUITMENT404', '가게를 찾을 수 없어요.')
    }
    return envelopeOk({
      recruitmentId: Number(found.id),
      storeName: found.storeName,
      description: found.storeDescription,
      menus: found.menu.map((m) => ({
        menuId: Number(m.id.replace(/\D/g, '')),
        name: m.name,
        price: m.price,
      })),
    })
  }),

  // 임시 주문 생성 ('주문 확정하기' 클릭 시)
  http.post(
    '/api/v1/recruitments/:recruitmentId/draft-orders',
    async ({ params, request }) => {
      if (!request.headers.get('X-Member-Id')) {
        return envelopeFail(401, 'MEMBER401', '로그인이 필요합니다.')
      }
      const found = store.find((g) => g.id === params.recruitmentId)
      if (!found) {
        return envelopeFail(404, 'RECRUITMENT404', '가게를 찾을 수 없어요.')
      }

      const body = (await request.json()) as {
        items?: { menuId: number; quantity: number }[]
      }
      const items = body.items ?? []
      if (
        items.length === 0 ||
        items.some((it) => !it.menuId || !(it.quantity >= 1))
      ) {
        return envelopeFail(400, 'COMMON400', '메뉴를 1개 이상 선택해주세요.')
      }

      const lines = items.map((it) => {
        const menu = found.menu.find(
          (m) => Number(m.id.replace(/\D/g, '')) === it.menuId,
        )
        return {
          menuName: menu?.name ?? '알 수 없는 메뉴',
          unitPrice: menu?.price ?? 0,
          quantity: it.quantity,
        }
      })
      const draftOrderId = Math.floor(Math.random() * 1000)

      return envelopeOk({
        draftOrderId,
        storeName: found.storeName,
        orderNumber: `DRAFT-${draftOrderId}`,
        status: 'DRAFT',
        totalAmount: lines.reduce(
          (sum, l) => sum + l.unitPrice * l.quantity,
          0,
        ),
        items: lines,
      })
    },
  ),

  // 사장 홈 - 진행 중인 모집 슬롯 목록
  http.get('/api/v1/owner/stores/:storeId/slots', ({ request, params }) => {
    if (!request.headers.get('X-Member-Id')) {
      return envelopeFail(401, 'MEMBER401', '로그인이 필요합니다.')
    }
    const storeId = Number(params.storeId)
    return envelopeOk(ownerSlots.filter((s) => s.storeId === storeId))
  }),

  // 사장 - 모집 슬롯 추가 ('공고 추가하기')
  http.post(
    '/api/v1/owner/stores/:storeId/slots',
    async ({ request, params }) => {
      if (!request.headers.get('X-Member-Id')) {
        return envelopeFail(401, 'MEMBER401', '로그인이 필요합니다.')
      }
      const body = (await request.json()) as {
        title?: string
        content?: string
        targetParticipantCount?: number
        discountRate?: number
        pickupLocation?: string
        pickupAt?: string
      }
      if (
        !body.title ||
        !body.content ||
        !body.targetParticipantCount ||
        !body.pickupLocation ||
        !body.pickupAt
      ) {
        return envelopeFail(400, 'COMMON400', '필수 항목을 모두 입력해주세요.')
      }

      // "yyyy-MM-ddTHH:mm:ss" (한국 시간) 을 로컬 시각으로 파싱
      const pickupAt = new Date(body.pickupAt)
      if (Number.isNaN(pickupAt.getTime())) {
        return envelopeFail(
          400,
          'SLOT_TIME_INVALID',
          '수령 시간 형식이 올바르지 않습니다.',
        )
      }
      const minute = pickupAt.getMinutes()
      if (minute !== 0 && minute !== 30) {
        return envelopeFail(
          400,
          'SLOT_TIME_UNIT',
          '수령 시간은 00분 또는 30분만 선택할 수 있습니다.',
        )
      }
      if (pickupAt.getTime() < Date.now() + 30 * 60 * 1000) {
        return envelopeFail(
          400,
          'SLOT_TIME_TOO_SOON',
          '현재 시각으로부터 30분 이후 시간만 선택할 수 있습니다.',
        )
      }

      // 마감 = 수령 30분 전 (서버가 계산)
      const deadlineAt = new Date(pickupAt.getTime() - 30 * 60 * 1000)
      const localIso = (d: Date) =>
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
          d.getHours(),
        )}:${pad(d.getMinutes())}:00`

      const slot: OwnerSlot = {
        slotId: Math.max(0, ...ownerSlots.map((s) => s.slotId)) + 1,
        storeId: Number(params.storeId),
        title: body.title,
        content: body.content,
        targetParticipantCount: body.targetParticipantCount,
        currentParticipantCount: 0,
        discountRate: body.discountRate ?? 0,
        pickupLocation: body.pickupLocation,
        pickupAt: body.pickupAt,
        deadlineAt: localIso(deadlineAt),
        status: 'RECRUITING',
      }
      ownerSlots.unshift(slot)
      return HttpResponse.json(
        {
          isSuccess: true,
          success: true,
          code: 'COMMON201',
          message: '리소스가 생성되었습니다.',
          result: slot,
        },
        { status: 201 },
      )
    },
  ),

  // 모집 슬롯(공동 주문) 취소 — 엔드포인트 미확정(추정)
  http.post('/api/v1/owner/slots/:slotId/cancel', ({ request, params }) => {
    if (!request.headers.get('X-Member-Id')) {
      return envelopeFail(401, 'MEMBER401', '로그인이 필요합니다.')
    }
    const idx = ownerSlots.findIndex((s) => s.slotId === Number(params.slotId))
    if (idx === -1) {
      return envelopeFail(404, 'SLOT404', '모집 슬롯을 찾을 수 없어요.')
    }
    ownerSlots.splice(idx, 1)
    return envelopeOk()
  }),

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

  http.post('/api/members/signup/store', async ({ request }) => {
    const body = (await request.json()) as Partial<StoreSignupPayload>
    if (
      !body.storeName ||
      !body.loginId ||
      !body.password ||
      !body.phoneNumber
    ) {
      return envelopeFail(400, 'COMMON400', '필수 항목을 모두 입력해주세요.')
    }
    if (members.some((m) => m.loginId === body.loginId)) {
      return envelopeFail(409, 'MEMBER409', '이미 사용 중인 아이디입니다.')
    }
    members.push({
      memberId: members.length + 1,
      loginId: body.loginId,
      password: body.password,
      role: 'STORE',
      storeId: members.length + 1,
      storeName: body.storeName,
      phoneNumber: body.phoneNumber,
    })
    return envelopeOk()
  }),

  http.post('/api/members/signup/student', async ({ request }) => {
    const body = (await request.json()) as Partial<StudentSignupPayload>
    if (
      !body.university ||
      !body.nickname ||
      !body.loginId ||
      !body.password ||
      !body.phoneNumber
    ) {
      return envelopeFail(400, 'COMMON400', '필수 항목을 모두 입력해주세요.')
    }
    if (
      !(ALLOWED_UNIVERSITIES as readonly string[]).includes(body.university)
    ) {
      return envelopeFail(400, 'COMMON400', '허용되지 않은 대학교입니다.')
    }
    if (members.some((m) => m.loginId === body.loginId)) {
      return envelopeFail(409, 'MEMBER409', '이미 사용 중인 아이디입니다.')
    }
    members.push({
      memberId: members.length + 1,
      loginId: body.loginId,
      password: body.password,
      role: 'STUDENT',
      university: body.university,
      nickname: body.nickname,
      phoneNumber: body.phoneNumber,
    })
    return envelopeOk()
  }),

  http.post('/api/members/login', async ({ request }) => {
    const body = (await request.json()) as Partial<LoginPayload>
    const found = members.find(
      (m) => m.loginId === body.loginId && m.password === body.password,
    )
    if (!found) {
      return envelopeFail(
        401,
        'MEMBER401',
        '아이디 또는 비밀번호가 올바르지 않습니다.',
      )
    }
    return envelopeOk({
      memberId: found.memberId,
      loginId: found.loginId,
      role: found.role,
      redirectPath: found.role === 'STORE' ? '/store' : '/student',
      ...(found.role === 'STORE'
        ? { storeId: found.storeId, storeName: found.storeName }
        : {}),
    })
  }),
]
