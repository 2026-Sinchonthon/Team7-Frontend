import { api, ApiError, type ApiEnvelope } from '@/api/client'
import type { OwnerSlot } from '@/types'

/**
 * 공동 주문 모집 슬롯 생성 요청 (POST /api/v1/owner/stores/{storeId}/slots).
 * `deadlineAt` 은 보내지 않는다 — 서버가 `pickupAt` 30분 전으로 계산한다.
 */
export interface CreateRecruitmentPayload {
  title: string
  content: string
  /** 목표 모집 인원 (1 이상) */
  targetParticipantCount: number
  /** 할인율 (%) */
  discountRate: number
  /** 픽업 장소 코드 (예: YONSEI_MAIN_GATE) */
  pickupLocation: string
  /** 수령 예정 시각 "yyyy-MM-dd'T'HH:mm:ss" — 한국 시간(타임존 미포함) */
  pickupAt: string
}

export const storeApi = {
  /** 사장 홈 - 진행 중인 모집 슬롯 목록 */
  listSlots: async (storeId: number, memberId: number): Promise<OwnerSlot[]> => {
    const { data } = await api.get<ApiEnvelope<OwnerSlot[]>>(
      `/v1/owner/stores/${storeId}/slots`,
      { headers: { 'X-Member-Id': memberId } },
    )
    return data.result ?? []
  },

  /**
   * 모집 슬롯(공동 주문) 취소.
   * 엔드포인트 미확정 — 백엔드 스펙 나오면 경로 조정 (현재 MSW 목만 동작).
   */
  cancelSlot: async (slotId: number, memberId: number): Promise<void> => {
    await api.post(
      `/v1/owner/slots/${slotId}/cancel`,
      {},
      { headers: { 'X-Member-Id': memberId } },
    )
  },

  /** 모집 슬롯 추가 ('공고 추가하기' 클릭 시) */
  createRecruitment: async (
    storeId: number,
    memberId: number,
    payload: CreateRecruitmentPayload,
  ): Promise<OwnerSlot> => {
    const { data } = await api.post<ApiEnvelope<OwnerSlot>>(
      `/v1/owner/stores/${storeId}/slots`,
      payload,
      { headers: { 'X-Member-Id': memberId } },
    )
    if (!data.result) {
      throw new ApiError(data.message || '공고를 추가하지 못했어요.')
    }
    return data.result
  },
}
