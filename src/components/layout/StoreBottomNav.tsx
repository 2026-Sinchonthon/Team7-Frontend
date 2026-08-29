import { NavLink } from 'react-router-dom'

import { HomeIcon, MenuIcon, ScaleIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'

const tabClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium',
    isActive ? 'text-brand-500' : 'text-gray-400',
  )

/**
 * 사장용 하단 탭 바. '주문 접수'는 시안이 나오면 라우트를 붙입니다.
 * '마이페이지'는 학생과 공용(`/my` — 로그아웃 포함).
 */
export function StoreBottomNav() {
  return (
    <nav className="sticky bottom-0 z-10 border-t border-gray-100 bg-white pb-[env(safe-area-inset-bottom)]">
      <ul className="flex">
        <li className="flex-1">
          <NavLink to="/store" end className={tabClass}>
            <HomeIcon className="size-6" />홈
          </NavLink>
        </li>
        <li className="flex-1">
          <button
            type="button"
            aria-disabled="true"
            className="flex w-full flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-gray-400"
          >
            <ScaleIcon className="size-6" />
            주문 접수
          </button>
        </li>
        <li className="flex-1">
          <NavLink to="/my" className={tabClass}>
            <MenuIcon className="size-6" />
            마이페이지
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
