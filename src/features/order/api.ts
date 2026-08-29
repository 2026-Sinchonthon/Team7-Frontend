import { api } from '@/api/client'
import type { MyOrder } from '@/types'

export const orderApi = {
  list: async () => {
    const { data } = await api.get<MyOrder[]>('/orders')
    return data
  },

  detail: async (orderId: string) => {
    const { data } = await api.get<MyOrder>(`/orders/${orderId}`)
    return data
  },
}
