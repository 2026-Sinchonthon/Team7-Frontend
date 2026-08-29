import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { orderKeys } from '@/features/order/queries'
import type { OrderItem } from '@/types'

import {
  groupBuyApi,
  type CreateGroupBuyPayload,
  type GroupBuyListParams,
} from './api'

export const groupBuyKeys = {
  all: ['group-buys'] as const,
  list: (params: GroupBuyListParams) =>
    [...groupBuyKeys.all, 'list', params] as const,
  detail: (id: string) => [...groupBuyKeys.all, 'detail', id] as const,
}

export function useGroupBuyList(params: GroupBuyListParams) {
  return useQuery({
    queryKey: groupBuyKeys.list(params),
    queryFn: () => groupBuyApi.list(params),
  })
}

export function useGroupBuyDetail(id: string) {
  return useQuery({
    queryKey: groupBuyKeys.detail(id),
    queryFn: () => groupBuyApi.detail(id),
    enabled: Boolean(id),
  })
}

export function useCreateGroupBuy() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateGroupBuyPayload) => groupBuyApi.create(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: groupBuyKeys.all })
    },
  })
}

export function useJoinGroupBuy(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (amount: number) => groupBuyApi.join(id, amount),
    onSuccess: (data) => {
      qc.setQueryData(groupBuyKeys.detail(id), data)
      qc.invalidateQueries({ queryKey: groupBuyKeys.all })
    },
  })
}

export function useLeaveGroupBuy(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => groupBuyApi.leave(id),
    onSuccess: (data) => {
      qc.setQueryData(groupBuyKeys.detail(id), data)
      qc.invalidateQueries({ queryKey: groupBuyKeys.all })
    },
  })
}

export function useConfirmOrder(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (items: OrderItem[]) => groupBuyApi.order(id, items),
    onSuccess: (data) => {
      qc.setQueryData(groupBuyKeys.detail(id), data)
      qc.invalidateQueries({ queryKey: groupBuyKeys.all })
    },
  })
}

export function usePayOrder(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => groupBuyApi.pay(id),
    onSuccess: (data) => {
      qc.setQueryData(groupBuyKeys.detail(id), data)
      qc.invalidateQueries({ queryKey: groupBuyKeys.all })
      qc.invalidateQueries({ queryKey: orderKeys.all })
    },
  })
}
