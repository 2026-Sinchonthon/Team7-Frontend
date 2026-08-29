import { api } from '@/api/client'
import type {
  GroupBuy,
  GroupBuyDetail,
  GroupBuyStatus,
  OrderItem,
  Paginated,
} from '@/types'

export interface GroupBuyListParams {
  page?: number
  size?: number
  status?: GroupBuyStatus
  category?: string
  keyword?: string
}

export interface CreateGroupBuyPayload {
  title: string
  storeName: string
  category: string
  description: string
  deliveryFee: number
  minOrderAmount: number
  capacity: number
  meetupPlace: string
  deadline: string
}

export const groupBuyApi = {
  list: async (params: GroupBuyListParams) => {
    const { data } = await api.get<Paginated<GroupBuy>>('/group-buys', {
      params,
    })
    return data
  },

  detail: async (id: string) => {
    const { data } = await api.get<GroupBuyDetail>(`/group-buys/${id}`)
    return data
  },

  create: async (payload: CreateGroupBuyPayload) => {
    const { data } = await api.post<GroupBuyDetail>('/group-buys', payload)
    return data
  },

  join: async (id: string, amount: number) => {
    const { data } = await api.post<GroupBuyDetail>(`/group-buys/${id}/join`, {
      amount,
    })
    return data
  },

  /** 선택한 메뉴로 단체 주문에 참여(확정) */
  order: async (id: string, items: OrderItem[]) => {
    const { data } = await api.post<GroupBuyDetail>(`/group-buys/${id}/order`, {
      items,
    })
    return data
  },

  /** 내 몫 결제 */
  pay: async (id: string) => {
    const { data } = await api.post<GroupBuyDetail>(`/group-buys/${id}/pay`)
    return data
  },

  leave: async (id: string) => {
    const { data } = await api.post<GroupBuyDetail>(`/group-buys/${id}/leave`)
    return data
  },
}
