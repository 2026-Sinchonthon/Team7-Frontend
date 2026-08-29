import { NavLink } from 'react-router-dom'

import { HomeIcon, MenuIcon, TicketIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'

const TABS = [
  { to: '/', label: '홈', icon: HomeIcon, end: true },
  { to: '/orders', label: '주문 내역', icon: TicketIcon, end: false },
  { to: '/my', label: '마이페이지', icon: MenuIcon, end: false },
]

export function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-10 border-t border-gray-100 bg-white pb-[env(safe-area-inset-bottom)]">
      <ul className="flex">
        {TABS.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium',
                  isActive ? 'text-brand-500' : 'text-gray-400',
                )
              }
            >
              <Icon className="size-6" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
