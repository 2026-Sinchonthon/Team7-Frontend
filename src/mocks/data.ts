import type { GroupBuyDetail, MyOrder, OwnerSlot } from '@/types'

const hoursFromNow = (h: number) =>
  new Date(Date.now() + h * 60 * 60 * 1000).toISOString()

// 이미지는 임시 플레이스홀더입니다. 실제 API 연동 시 교체하세요.
const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/480`

export const mockGroupBuys: GroupBuyDetail[] = [
  {
    id: '1',
    title: '환한식당 백반 같이 시켜요',
    storeName: '환한식당',
    category: '한식 · 백반',
    status: 'OPEN',
    deliveryFee: 3000,
    minOrderAmount: 20000,
    currentAmount: 18500,
    capacity: 4,
    participantCount: 3,
    meetupPlace: '연대 정문 수령',
    likeCount: 20,
    liked: false,
    deadline: hoursFromNow(2),
    createdAt: hoursFromNow(-3),
    orderNo: '0000111289',
    host: { id: 'u-1', nickname: '골목단골' },
    description: '각자 먹을 메뉴 담고 주문 확정해주세요. 수령은 연대 정문 앞!',
    storeDescription:
      '20년째 신촌 골목을 지키고 있어요. 오늘도 든든한 한 끼 준비했습니다.',
    storeImageUrl: img('hwanhan-sikdang'),
    menu: [
      { id: 'm-1', name: '제육볶음 백반', price: 7500 },
      { id: 'm-2', name: '순두부찌개', price: 7500 },
      { id: 'm-3', name: '계란말이', price: 3500 },
    ],
    participants: [
      {
        userId: 'u-1',
        nickname: '골목단골',
        amount: 7500,
        joinedAt: hoursFromNow(-3),
        items: [
          { menuId: 'm-1', name: '제육볶음 백반', quantity: 1, price: 7500 },
        ],
      },
      {
        userId: 'u-2',
        nickname: '배고픈현우',
        amount: 7500,
        joinedAt: hoursFromNow(-2),
        items: [
          { menuId: 'm-2', name: '순두부찌개', quantity: 1, price: 7500 },
        ],
      },
      {
        userId: 'u-3',
        nickname: 'ewha_j',
        amount: 3500,
        joinedAt: hoursFromNow(-1),
        items: [{ menuId: 'm-3', name: '계란말이', quantity: 1, price: 3500 }],
      },
    ],
  },
  {
    id: '2',
    title: '이대 아우어베이커리 디저트 공구 🥐',
    storeName: '아우어베이커리 이대점',
    category: '카페 · 디저트',
    status: 'OPEN',
    deliveryFee: 3500,
    minOrderAmount: 15000,
    currentAmount: 16800,
    capacity: 5,
    participantCount: 4,
    meetupPlace: '이화여대 정문 앞',
    likeCount: 12,
    liked: true,
    deadline: hoursFromNow(5),
    createdAt: hoursFromNow(-6),
    orderNo: '0000111290',
    host: { id: 'u-9', nickname: '빵순이' },
    description: '오후 6시 30분에 정문에서 만나요.',
    storeDescription:
      '매일 아침 구운 크루아상과 구움과자. 이대 정문 앞에서 만나요.',
    storeImageUrl: img('our-bakery'),
    menu: [
      { id: 'm-4', name: '크루아상', price: 4500 },
      { id: 'm-5', name: '휘낭시에', price: 3800 },
      { id: 'm-6', name: '아메리카노', price: 4000 },
    ],
    participants: [
      {
        userId: 'u-9',
        nickname: '빵순이',
        amount: 4500,
        joinedAt: hoursFromNow(-6),
        items: [{ menuId: 'm-4', name: '크루아상', quantity: 1, price: 4500 }],
      },
      {
        userId: 'u-10',
        nickname: '민지',
        amount: 3800,
        joinedAt: hoursFromNow(-5),
        items: [{ menuId: 'm-5', name: '휘낭시에', quantity: 1, price: 3800 }],
      },
      {
        userId: 'u-11',
        nickname: 'soo',
        amount: 4000,
        joinedAt: hoursFromNow(-4),
        items: [
          { menuId: 'm-6', name: '아메리카노', quantity: 1, price: 4000 },
        ],
      },
      {
        userId: 'u-12',
        nickname: '현생',
        amount: 4500,
        joinedAt: hoursFromNow(-2),
        items: [{ menuId: 'm-4', name: '크루아상', quantity: 1, price: 4500 }],
      },
    ],
  },
  {
    id: '3',
    title: '연대 앞 마라탕 3인 모집',
    storeName: '탕화쿵푸마라탕 연대점',
    category: '중식 · 마라',
    status: 'OPEN',
    deliveryFee: 2500,
    minOrderAmount: 18000,
    currentAmount: 9900,
    capacity: 3,
    participantCount: 1,
    meetupPlace: '연세대 정문 스타벅스 앞',
    likeCount: 7,
    liked: false,
    deadline: hoursFromNow(1),
    createdAt: hoursFromNow(-1),
    orderNo: '0000111291',
    host: { id: 'u-20', nickname: '마라마라' },
    description: '재료는 셀프바에서 골라 담고 계산은 1/n 합니다.',
    storeDescription: '얼얼한 마라 맛집. 오늘도 신선한 재료로 준비했습니다.',
    storeImageUrl: img('malatang'),
    menu: [
      { id: 'm-7', name: '마라탕 (2단계)', price: 9900 },
      { id: 'm-8', name: '꿔바로우', price: 12000 },
      { id: 'm-9', name: '옥수수 콘치즈', price: 5000 },
    ],
    participants: [
      {
        userId: 'u-20',
        nickname: '마라마라',
        amount: 9900,
        joinedAt: hoursFromNow(-1),
        items: [
          { menuId: 'm-7', name: '마라탕 (2단계)', quantity: 1, price: 9900 },
        ],
      },
    ],
  },
]

const minutesFromNow = (m: number) =>
  new Date(Date.now() + m * 60 * 1000).toISOString()

/** 사장 홈 - 진행 중인 모집 슬롯 (GET /api/v1/owner/stores/{storeId}/slots) */
export const mockOwnerSlots: OwnerSlot[] = [
  {
    slotId: 1,
    storeId: 1,
    title: '뿌링클 공동주문',
    content: '함께 주문할 학생을 모집합니다.',
    targetParticipantCount: 4,
    currentParticipantCount: 4,
    discountRate: 10,
    pickupLocation: 'SOGANG_MAIN_GATE',
    pickupAt: minutesFromNow(60).slice(0, 19),
    deadlineAt: minutesFromNow(-1),
    status: 'CONFIRMED',
    // 주문 요약/금액은 실제 목록 API에 없어 목 데이터로만 채웁니다.
    orderSummary: '뿌링클 외 2개',
    totalAmount: 17000,
  },
  {
    slotId: 2,
    storeId: 1,
    title: '점심 한식 공동주문',
    content: '함께 주문할 학생을 모집합니다.',
    targetParticipantCount: 4,
    currentParticipantCount: 2,
    discountRate: 10,
    pickupLocation: 'YONSEI_MAIN_GATE',
    pickupAt: minutesFromNow(90).slice(0, 19),
    deadlineAt: minutesFromNow(17),
    status: 'RECRUITING',
  },
]

const minutesAgo = (m: number) =>
  new Date(Date.now() - m * 60 * 1000).toISOString()

export const mockOrders: MyOrder[] = [
  {
    id: 'o-1',
    groupBuyId: '1',
    storeName: '환한식당',
    summary: '제육볶음 백반 외 2개',
    amount: 17000,
    status: 'REQUESTED',
    orderedAt: minutesAgo(4),
  },
  {
    id: 'o-2',
    groupBuyId: '2',
    storeName: '아우어베이커리 이대점',
    summary: '크루아상 외 1개',
    amount: 12300,
    status: 'COOKING',
    orderedAt: minutesAgo(25),
  },
  {
    id: 'o-3',
    groupBuyId: '3',
    storeName: '탕화쿵푸마라탕 연대점',
    summary: '마라탕 (2단계)',
    amount: 9900,
    status: 'DELIVERING',
    orderedAt: minutesAgo(48),
  },
]
