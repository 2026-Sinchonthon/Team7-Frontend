import type { ReactNode } from 'react'

/** 제목만 있는 기본 상단바 */
export function ScreenHeader({
  title,
  right,
}: {
  title: string
  right?: ReactNode
}) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-white px-4 pb-2 pt-3 shadow-[0_2px_16px_rgba(0,0,0,0.04)]">
      <h1 className="text-xl font-extrabold text-[#191d1f]">{title}</h1>
      {right}
    </header>
  )
}
