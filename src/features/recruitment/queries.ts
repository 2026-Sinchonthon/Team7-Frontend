import { useMutation, useQuery } from '@tanstack/react-query'

import { useAuthStore } from '@/stores/authStore'
import type { DraftOrderItem } from '@/types'

import { recruitmentApi } from './api'

export const recruitmentKeys = {
  all: ['recruitments'] as const,
  detail: (recruitmentId: string) =>
    [...recruitmentKeys.all, 'detail', recruitmentId] as const,
}

export function useRecruitments() {
  return useQuery({
    queryKey: recruitmentKeys.all,
    queryFn: recruitmentApi.list,
  })
}

export function useRecruitmentDetail(recruitmentId: string) {
  return useQuery({
    queryKey: recruitmentKeys.detail(recruitmentId),
    queryFn: () => recruitmentApi.detail(recruitmentId),
    enabled: Boolean(recruitmentId),
  })
}

export function useCreateDraftOrder(recruitmentId: string) {
  // 로그인 전(개발 중)에는 목 회원 1번으로 요청합니다.
  const memberId = useAuthStore((s) => s.member?.memberId ?? 1)
  return useMutation({
    mutationFn: (items: DraftOrderItem[]) =>
      recruitmentApi.createDraftOrder(recruitmentId, items, memberId),
  })
}
