import axios, { AxiosError } from 'axios'

import { env } from '@/lib/env'
import { useAuthStore } from '@/stores/authStore'

export const api = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorBody>) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().clearAuth()
    }
    return Promise.reject(normalizeError(error))
  },
)

export interface ApiErrorBody {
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
