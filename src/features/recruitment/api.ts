import { api, ApiError, type ApiEnvelope } from '@/api/client'
import type {
  DraftOrder,
  DraftOrderItem,
  Recruitment,
  RecruitmentDetail,
} from '@/types'

export const recruitmentApi = {
  /** 홈 화면 진입 시 공구(모집글) 목록 조회 */
  list: async (): Promise<Recruitment[]> => {
    const { data } =
      await api.get<ApiEnvelope<Recruitment[]>>('/v1/recruitments')
    return data.result ?? []
  },

  /** 메인에서 가게 카드 클릭 시 가게 상세 조회 */
  detail: async (recruitmentId: string): Promise<RecruitmentDetail> => {
    const { data } = await api.get<ApiEnvelope<RecruitmentDetail>>(
      `/v1/recruitments/${recruitmentId}`,
    )
    if (!data.result) {
      throw new ApiError(data.message || '가게 정보를 불러오지 못했어요.')
    }
    return data.result
  },

  /** 메뉴 선택 후 '주문 확정하기' 클릭 시 임시 주문 생성 */
  createDraftOrder: async (
    recruitmentId: string,
    items: DraftOrderItem[],
    memberId: number,
  ): Promise<DraftOrder> => {
    const { data } = await api.post<ApiEnvelope<DraftOrder>>(
      `/v1/recruitments/${recruitmentId}/draft-orders`,
      { items },
      { headers: { 'X-Member-Id': memberId } },
    )
    if (!data.result) {
      throw new ApiError(data.message || '주문을 확정하지 못했어요.')
    }
    return data.result
  },
}
