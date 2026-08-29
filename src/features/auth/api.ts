import { api } from '@/api/client'
import type { User } from '@/types'

export interface LoginPayload {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  accessToken: string
}

export const authApi = {
  login: async (payload: LoginPayload) => {
    const { data } = await api.post<AuthResponse>('/auth/login', payload)
    return data
  },

  signup: async (payload: LoginPayload & { nickname: string }) => {
    const { data } = await api.post<AuthResponse>('/auth/signup', payload)
    return data
  },

  me: async () => {
    const { data } = await api.get<User>('/auth/me')
    return data
  },
}
