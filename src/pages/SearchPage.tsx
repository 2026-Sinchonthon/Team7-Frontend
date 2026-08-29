import { useNavigate } from 'react-router-dom'

import { ChevronLeftIcon, SearchIcon } from '@/components/ui/icons'

export function SearchPage() {
  const navigate = useNavigate()

  return (
    <div className="flex-1">
      <header className="sticky top-0 z-10 flex items-center gap-2 bg-white px-2 py-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="뒤로"
          className="grid size-9 place-items-center rounded-full text-ink"
        >
          <ChevronLeftIcon className="size-6" />
        </button>
        <div className="flex h-10 flex-1 items-center gap-2 rounded-xl bg-chip px-3 text-sm text-gray-400">
          <SearchIcon className="size-5" />
          가게 이름, 메뉴로 검색
        </div>
      </header>

      <p className="px-4 py-16 text-center text-sm text-gray-400">
        검색 화면은 아직 준비 중이에요.
      </p>
    </div>
  )
}
