import { api, ApiError, type ApiEnvelope } from '@/api/client'
import type { MemberRole } from '@/stores/authStore'

/** 대학생 회원가입이 허용된 대학교 */
export const ALLOWED_UNIVERSITIES = [
  '연세대학교',
  '이화여자대학교',
  '서강대학교',
  '홍익대학교',
  '명지대학교',
] as const

export type AllowedUniversity = (typeof ALLOWED_UNIVERSITIES)[number]

export interface StoreSignupPayload {
  storeName: string
  loginId: string
  password: string
  phoneNumber: string
}

export interface StudentSignupPayload {
  university: string
  nickname: string
  loginId: string
  password: string
  phoneNumber: string
}

export interface LoginPayload {
  loginId: string
  password: string
}

export interface LoginResult {
  memberId: number
  loginId: string
  role: MemberRole
  /** 역할별 이동 경로 (STORE: /store, STUDENT: /student) */
  redirectPath: string
  /** STORE 회원일 때만 내려옴 */
  storeId?: number
  /** STORE 회원일 때만 내려옴 */
  storeName?: string
}

export const authApi = {
  signupStore: async (payload: StoreSignupPayload): Promise<void> => {
    await api.post('/members/signup/store', payload)
  },

  signupStudent: async (payload: StudentSignupPayload): Promise<void> => {
    await api.post('/members/signup/student', payload)
  },

  login: async (payload: LoginPayload): Promise<LoginResult> => {
    const { data } = await api.post<ApiEnvelope<LoginResult>>(
      '/members/login',
      payload,
    )
    if (!data.result) {
      throw new ApiError(data.message || '로그인 응답이 올바르지 않습니다.')
    }
    return data.result
  },
}
