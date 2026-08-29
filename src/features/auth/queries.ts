import { useMutation } from '@tanstack/react-query'

import { useAuthStore } from '@/stores/authStore'

import {
  authApi,
  type LoginPayload,
  type StoreSignupPayload,
  type StudentSignupPayload,
} from './api'

export function useStoreSignup() {
  return useMutation({
    mutationFn: (payload: StoreSignupPayload) => authApi.signupStore(payload),
  })
}

export function useStudentSignup() {
  return useMutation({
    mutationFn: (payload: StudentSignupPayload) =>
      authApi.signupStudent(payload),
  })
}

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth)
  return useMutation({
    mutationFn: (payload: LoginPayload) => authApi.login(payload),
    onSuccess: ({ memberId, loginId, role, storeId, storeName }) =>
      setAuth({ memberId, loginId, role, storeId, storeName }),
  })
}
