import { Link } from 'react-router-dom'

import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/stores/authStore'

export function MyPage() {
  const { isAuthenticated, member, clearAuth } = useAuthStore()

  const roleLabel =
    member?.role === 'STORE'
      ? '사장님'
      : member?.role === 'STUDENT'
        ? '대학생'
        : ''

  return (
    <div className="flex-1">
      <ScreenHeader title="마이페이지" />

      <div className="space-y-4 p-4">
        {isAuthenticated ? (
          <div className="flex items-center justify-between rounded-2xl border border-card-border p-4">
            <div>
              <p className="font-bold text-ink">{member?.loginId}</p>
              <p className="text-sm text-ink-soft">{roleLabel}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={clearAuth}>
              로그아웃
            </Button>
          </div>
        ) : (
          <Link to="/login" className="block">
            <Button size="lg" className="w-full">
              로그인 / 회원가입
            </Button>
          </Link>
        )}

        <ul className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-card-border">
          {['내가 연 공구', '찜한 공구', '알림 설정', '고객센터'].map(
            (label) => (
              <li
                key={label}
                className="px-4 py-3.5 text-sm text-gray-600"
                aria-disabled="true"
              >
                {label}
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  )
}
