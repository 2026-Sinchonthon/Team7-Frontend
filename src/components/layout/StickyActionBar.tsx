import type { ReactNode } from 'react'

import { BottomNav } from './BottomNav'

/** 화면 하단에 고정되는 주요 액션 버튼 + 탭 바 */
export function StickyActionBar({ children }: { children: ReactNode }) {
  return (
    <footer className="sticky bottom-0 z-20 mt-auto bg-white">
      <div className="p-4">{children}</div>
      <BottomNav />
    </footer>
  )
}
