import { Outlet } from 'react-router-dom'

import { BottomNav } from './BottomNav'

/** 하단 탭 바를 가진 최상위 화면(홈 / 주문 내역 / 마이페이지)용 레이아웃 */
export function TabLayout() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  )
}
