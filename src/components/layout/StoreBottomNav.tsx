import { NavLink } from 'react-router-dom'

import { HomeIcon, MenuIcon, ScaleIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'

/**
 * 사장용 하단 탭 바. '홈'만 시안이 나와 연결돼 있고,
 * '주문 접수' · '마이페이지'는 각 시안이 나오면 라우트를 붙입니다.
 */
export function StoreBottomNav() {
  return (
    <nav className="sticky bottom-0 z-10 border-t border-gray-100 bg-white pb-[env(safe-area-inset-bottom)]">
      <ul className="flex">
        <li className="flex-1">
          <NavLink
            to="/store"
            end
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium',
                isActive ? 'text-brand-500' : 'text-gray-400',
              )
            }
          >
            <HomeIcon className="size-6" />홈
          </NavLink>
        </li>
        {[
          { label: '주문 접수', icon: ScaleIcon },
          { label: '마이페이지', icon: MenuIcon },
        ].map(({ label, icon: Icon }) => (
          <li key={label} className="flex-1">
            <button
              type="button"
              aria-disabled="true"
              className="flex w-full flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-gray-400"
            >
              <Icon className="size-6" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
