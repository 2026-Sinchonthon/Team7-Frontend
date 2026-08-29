import { useMutation } from '@tanstack/react-query'

import { useAuthStore } from '@/stores/authStore'

import { authApi, type LoginPayload } from './api'

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth)
  return useMutation({
    mutationFn: (payload: LoginPayload) => authApi.login(payload),
    onSuccess: (data) => setAuth(data),
  })
}

export function useSignup() {
  const setAuth = useAuthStore((s) => s.setAuth)
  return useMutation({
    mutationFn: (payload: LoginPayload & { nickname: string }) =>
      authApi.signup(payload),
    onSuccess: (data) => setAuth(data),
  })
}
