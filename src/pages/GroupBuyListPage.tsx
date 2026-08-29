import { useSearchParams } from 'react-router-dom'

import { PageLoader } from '@/components/ui/Spinner'
import { cn } from '@/lib/cn'
import { GroupBuyCard } from '@/features/groupbuy/GroupBuyCard'
import { useGroupBuyList } from '@/features/groupbuy/queries'
import type { GroupBuyStatus } from '@/types'

const FILTERS: { label: string; value: GroupBuyStatus | 'ALL' }[] = [
  { label: '전체', value: 'ALL' },
  { label: '모집중', value: 'OPEN' },
  { label: '주문마감', value: 'LOCKED' },
  { label: '완료', value: 'COMPLETED' },
]

export function GroupBuyListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const status = (searchParams.get('status') ?? 'ALL') as GroupBuyStatus | 'ALL'

  const { data, isLoading, isError } = useGroupBuyList({
    status: status === 'ALL' ? undefined : status,
    size: 20,
  })

  return (
    <div className="flex-1 space-y-4 p-4">
      <h1 className="text-lg font-bold">배달 공구</h1>

      <div className="flex gap-2 overflow-x-auto">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() =>
              setSearchParams(f.value === 'ALL' ? {} : { status: f.value })
            }
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-sm font-medium',
              status === f.value
                ? 'border-brand-500 bg-brand-50 text-brand-600'
                : 'border-gray-200 bg-white text-gray-500',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {isLoading && <PageLoader />}
      {isError && (
        <p className="text-sm text-red-500">목록을 불러오지 못했어요.</p>
      )}

      <div className="space-y-3">
        {data?.items.map((gb) => (
          <GroupBuyCard key={gb.id} groupBuy={gb} />
        ))}
        {data?.items.length === 0 && (
          <p className="py-12 text-center text-sm text-gray-400">
            조건에 맞는 공구가 없어요.
          </p>
        )}
      </div>
    </div>
  )
}
