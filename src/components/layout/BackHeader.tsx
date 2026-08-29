import { useNavigate } from 'react-router-dom'

import { ChevronLeftIcon } from '@/components/ui/icons'

/** 뒤로가기 버튼 + 제목이 있는 상단바 */
export function BackHeader({ title }: { title: string }) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-10 flex items-center gap-1 bg-white px-2 pb-2 pt-3">
      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label="뒤로가기"
        className="grid size-9 place-items-center rounded-full text-ink hover:bg-gray-100"
      >
        <ChevronLeftIcon className="size-6" />
      </button>
      <h1 className="text-base font-bold text-ink">{title}</h1>
    </header>
  )
}
