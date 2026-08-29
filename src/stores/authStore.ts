import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type MemberRole = 'STORE' | 'STUDENT'

export interface AuthMember {
  memberId: number
  loginId: string
  role: MemberRole
  /** STORE 회원일 때만 — 로그인 응답에 포함 */
  storeId?: number
  /** STORE 회원일 때만 — 사장 홈 헤더에 표시 */
  storeName?: string
}

interface AuthState {
  member: AuthMember | null
  isAuthenticated: boolean
  setAuth: (member: AuthMember) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      member: null,
      isAuthenticated: false,
      setAuth: (member) => set({ member, isAuthenticated: true }),
      clearAuth: () => set({ member: null, isAuthenticated: false }),
    }),
    {
      name: 'sinchonton-auth',
      partialize: (state) => ({
        member: state.member,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
