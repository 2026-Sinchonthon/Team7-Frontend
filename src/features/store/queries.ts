import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useAuthStore } from '@/stores/authStore'

import { type CreateRecruitmentPayload, storeApi } from './api'

export const storeKeys = {
  all: ['store'] as const,
  slots: (storeId: number) => [...storeKeys.all, 'slots', storeId] as const,
}

/** 로그인 전(개발 중)에는 목 사장(store1, memberId 2 / storeId 1)으로 요청합니다. */
function useOwnerIds() {
  const member = useAuthStore((s) => s.member)
  return {
    memberId: member?.memberId ?? 2,
    storeId: member?.storeId ?? 1,
  }
}

export function useOwnerSlots() {
  const { storeId, memberId } = useOwnerIds()
  return useQuery({
    queryKey: storeKeys.slots(storeId),
    queryFn: () => storeApi.listSlots(storeId, memberId),
  })
}

export function useCancelSlot() {
  const { storeId, memberId } = useOwnerIds()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (slotId: number) => storeApi.cancelSlot(slotId, memberId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: storeKeys.slots(storeId) }),
  })
}

export function useCreateRecruitment() {
  const { storeId, memberId } = useOwnerIds()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateRecruitmentPayload) =>
      storeApi.createRecruitment(storeId, memberId, payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: storeKeys.slots(storeId) }),
  })
}
