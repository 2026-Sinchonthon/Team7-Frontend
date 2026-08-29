import { useNavigate } from 'react-router-dom'

import { HomeHeader } from '@/components/layout/HomeHeader'
import { PageLoader } from '@/components/ui/Spinner'
import { SearchIcon } from '@/components/ui/icons'
import { GroupBuyCard } from '@/features/groupbuy/GroupBuyCard'
import { useGroupBuyList } from '@/features/groupbuy/queries'

export function HomePage() {
  const navigate = useNavigate()
  const { data, isLoading, isError } = useGroupBuyList({
    status: 'OPEN',
    size: 20,
  })

  return (
    <div className="flex flex-1 flex-col">
      <HomeHeader area="내 주변 공구" />

      <div className="px-4 pb-3 pt-2">
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="flex h-10 w-full items-center gap-2 rounded-xl bg-chip px-3 text-sm text-gray-400"
        >
          <SearchIcon className="size-5" />
          가게 이름, 메뉴로 검색
        </button>
      </div>

      <div className="flex-1 space-y-4 px-4 pb-10">
        {isLoading && <PageLoader />}

        {isError && (
          <p className="py-10 text-center text-sm text-red-500">
            목록을 불러오지 못했어요. 잠시 후 다시 시도해주세요.
          </p>
        )}

        {data?.items.map((groupBuy) => (
          <GroupBuyCard key={groupBuy.id} groupBuy={groupBuy} />
        ))}

        {data && data.items.length === 0 && (
          <p className="py-16 text-center text-sm text-gray-400">
            내 주변에 열린 공구가 없어요.
          </p>
        )}
      </div>
    </div>
  )
}
