import axios, { AxiosError } from 'axios'

import { env } from '@/lib/env'
import { useAuthStore } from '@/stores/authStore'

export const api = axios.create({
  // 목을 켠 배포에서는 같은 오리진('/api')으로 요청해 MSW 서비스워커가 가로채도록 한다.
  baseURL: env.useMock ? '/api' : env.apiBaseUrl,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
  // 세션 쿠키 기반 인증 (로그인 응답에 토큰이 없음)
  withCredentials: true,
})

api.interceptors.response.use(
  (response) => {
    // 공통 응답 봉투 `{ isSuccess, code, message, result }` 에서
    // HTTP 200 이지만 논리적으로 실패한 경우를 에러로 변환합니다.
    const body: unknown = response.data
    if (
      body &&
      typeof body === 'object' &&
      'isSuccess' in body &&
      (body as ApiEnvelope).isSuccess === false
    ) {
      const envelope = body as ApiEnvelope
      return Promise.reject(
        new ApiError(
          envelope.message || '요청에 실패했습니다.',
          response.status,
          envelope.code,
        ),
      )
    }
    return response
  },
  (error: AxiosError<ApiErrorBody>) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().clearAuth()
    }
    return Promise.reject(normalizeError(error))
  },
)

/** 서버 공통 응답 봉투 */
export interface ApiEnvelope<T = unknown> {
  isSuccess: boolean
  code: string
  message: string
  result?: T
}

export interface ApiErrorBody {
  isSuccess?: boolean
  message?: string
  code?: string
}

export class ApiError extends Error {
  status?: number
  code?: string

  constructor(message: string, status?: number, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

function normalizeError(error: AxiosError<ApiErrorBody>): ApiError {
  const status = error.response?.status
  const message =
    error.response?.data?.message ??
    error.message ??
    '알 수 없는 오류가 발생했습니다.'
  return new ApiError(message, status, error.response?.data?.code)
}
