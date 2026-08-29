import { Outlet } from 'react-router-dom'

import { StoreBottomNav } from './StoreBottomNav'

/** 사장용 하단 탭 바를 가진 최상위 화면 레이아웃 */
export function StoreTabLayout() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <StoreBottomNav />
    </div>
  )
}
