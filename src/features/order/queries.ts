import { useQuery } from '@tanstack/react-query'

import { orderApi } from './api'

export const orderKeys = {
  all: ['orders'] as const,
  detail: (id: string) => ['orders', 'detail', id] as const,
}

export function useMyOrders() {
  return useQuery({
    queryKey: orderKeys.all,
    queryFn: orderApi.list,
  })
}

export function useOrder(orderId: string) {
  return useQuery({
    queryKey: orderKeys.detail(orderId),
    queryFn: () => orderApi.detail(orderId),
    enabled: Boolean(orderId),
  })
}
