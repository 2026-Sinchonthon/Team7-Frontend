export interface User {
  id: string
  nickname: string
  email: string
  campus?: string
  createdAt: string
}

export type GroupBuyStatus =
  | 'OPEN' // 모집 중
  | 'LOCKED' // 주문 마감(정산 대기)
  | 'ORDERED' // 배달 주문 완료
  | 'COMPLETED' // 수령/정산 완료
  | 'CANCELED' // 취소됨

export interface GroupBuy {
  id: string
  title: string
  storeName: string
  category: string
  status: GroupBuyStatus
  /** 배달비 (원) */
  deliveryFee: number
  /** 최소 주문 금액 (원) */
  minOrderAmount: number
  /** 현재까지 모인 주문 금액 (원) */
  currentAmount: number
  /** 모집 정원 */
  capacity: number
  participantCount: number
  /** 픽업/수령 장소 */
  meetupPlace: string
  /** 대표 이미지 URL (없으면 그라데이션 플레이스홀더) */
  thumbnailUrl?: string
  /** 찜 수 */
  likeCount: number
  /** 내가 찜했는지 여부 */
  liked?: boolean
  host: Pick<User, 'id' | 'nickname'>
  /** 주문 마감 시각 (ISO) */
  deadline: string
  createdAt: string
}

export interface MenuItem {
  id: string
  name: string
  /** 단가 (원) */
  price: number
}

export interface GroupBuyDetail extends GroupBuy {
  /** 공구 개설자가 남긴 안내 문구 */
  description: string
  /** 가게 소개 문구 */
  storeDescription: string
  /** 가게 대표 사진 URL */
  storeImageUrl?: string
  /** 단체 주문 번호 */
  orderNo: string
  /** 주문 가능한 메뉴 */
  menu: MenuItem[]
  /** 내가 이 공구에 참여(주문)했는지 */
  joined?: boolean
  /** 내 결제 완료 여부 */
  paid?: boolean
  participants: GroupBuyParticipant[]
}

export interface OrderItem {
  menuId: string
  name: string
  quantity: number
  /** 단가 (원) */
  price: number
}

export interface GroupBuyParticipant {
  userId: string
  nickname: string
  /** 개인 주문 금액 (원) */
  amount: number
  /** 이 참여자가 담은 메뉴 */
  items?: OrderItem[]
  joinedAt: string
}

/** 가게 상세 메뉴 항목 */
export interface RecruitmentMenu {
  menuId: number
  name: string
  /** 메뉴 가격 (원) */
  price: number
}

/** 가게 상세 (GET /api/v1/recruitments/{recruitmentId}) */
export interface RecruitmentDetail {
  recruitmentId: number
  storeName: string
  /** 가게 소개 */
  description: string
  menus: RecruitmentMenu[]
}

/** 임시 주문 요청 항목 (POST /api/v1/recruitments/{id}/draft-orders) */
export interface DraftOrderItem {
  menuId: number
  /** 수량 (1 이상) */
  quantity: number
}

/** 임시 주문 결과의 메뉴 항목 (서버가 계산) */
export interface DraftOrderLine {
  menuName: string
  /** 단가 (원) */
  unitPrice: number
  quantity: number
}

/** 임시 주문 생성 결과 */
export interface DraftOrder {
  /** 주문 확인 화면에서 선택 저장 시 사용 */
  draftOrderId: number
  storeName: string
  /** 주문 번호 영역에 표시 */
  orderNumber: string
  status: string
  /** 선택 메뉴 총액 (원) */
  totalAmount: number
  items: DraftOrderLine[]
}

/** 홈 화면 공구 카드 (GET /api/v1/recruitments) */
export interface Recruitment {
  /** 모집글 ID — 상세 조회에 사용 */
  recruitmentId: number
  restaurantId: number
  restaurantName: string
  /** 가게 이미지 URL (선택 — 없으면 플레이스홀더) */
  imageUrl?: string
  participantCount: number
  targetParticipantCount: number
  /** 주문 마감 시간 (ISO) */
  orderDeadlineAt: string
}

/** 모집 슬롯 상태 (RECRUITING 외 값은 백엔드 확정 전 — 문자열 허용) */
export type SlotStatus = 'RECRUITING' | (string & {})

/** 픽업 장소 코드 (학교 정문 등 — 백엔드 확정 전, 문자열 허용) */
export type PickupLocation = 'YONSEI_MAIN_GATE' | (string & {})

/**
 * 사장 홈 - 진행 중인 모집 슬롯 카드
 * GET /api/v1/owner/stores/{storeId}/slots
 */
export interface OwnerSlot {
  slotId: number
  storeId: number
  title: string
  content: string
  targetParticipantCount: number
  currentParticipantCount: number
  /** 할인율 (%) */
  discountRate: number
  pickupLocation: PickupLocation
  /** 픽업 시각 (ISO, 초 단위) */
  pickupAt: string
  /** 모집 마감 시각 (ISO) */
  deadlineAt: string
  status: SlotStatus
  /** 목 전용: 주문 요약 "뿌링클 외 2개" (실제 API 미제공) */
  orderSummary?: string
  /** 목 전용: 주문 총액 (원) (실제 API 미제공) */
  totalAmount?: number
}

export type OrderStatus =
  | 'REQUESTED' // 요청 대기 중
  | 'ACCEPTED' // 요청 수락됨
  | 'COOKING' // 조리 중
  | 'DELIVERING' // 배달 중
  | 'COMPLETED' // 수령 완료
  | 'CANCELED' // 취소됨

export interface MyOrder {
  id: string
  groupBuyId: string
  storeName: string
  /** "제육볶음 백반 외 2개" 형태의 주문 요약 */
  summary: string
  /** 내 주문 금액 (원) */
  amount: number
  status: OrderStatus
  orderedAt: string
}

export interface Paginated<T> {
  items: T[]
  page: number
  size: number
  totalPages: number
  totalElements: number
}
