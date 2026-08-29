import { useNavigate } from 'react-router-dom'

import { ChevronDownIcon, SearchIcon } from '@/components/ui/icons'
import { PageLoader } from '@/components/ui/Spinner'
import { OwnerSlotCard } from '@/features/store/OwnerSlotCard'
import { StoreQuickMenu } from '@/features/store/StoreQuickMenu'
import { useCancelSlot, useOwnerSlots } from '@/features/store/queries'
import { useAuthStore } from '@/stores/authStore'

export function StoreHomePage() {
  const navigate = useNavigate()
  const storeName = useAuthStore((s) => s.member?.storeName)
  const { data: slots, isLoading, isError } = useOwnerSlots()
  const cancel = useCancelSlot()

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-10 bg-white px-4 pb-2 pt-4 shadow-[0_2px_16px_rgba(0,0,0,0.04)]">
        <button type="button" className="flex items-center gap-1">
          <span className="text-xl font-extrabold text-[#191d1f]">
            {storeName ?? '내 가게'}
          </span>
          <ChevronDownIcon className="size-5 text-ink" />
        </button>
      </header>

      <StoreQuickMenu />

      <section className="flex flex-1 flex-col px-4 pt-6">
        <h2 className="pb-3 text-sm font-bold text-ink">진행 중인 공동 주문</h2>

        <div className="flex h-11 items-center gap-2 rounded-xl bg-chip px-3 text-sm text-gray-400">
          <SearchIcon className="size-5" />
          검색어를 입력하세요
        </div>

        <div className="flex-1 space-y-3 pt-4">
          {isLoading && <PageLoader />}

          {isError && (
            <p className="py-10 text-center text-sm text-red-500">
              목록을 불러오지 못했어요. 잠시 후 다시 시도해주세요.
            </p>
          )}

          {slots?.map((slot) => (
            <OwnerSlotCard
              key={slot.slotId}
              slot={slot}
              onCancel={(id) => cancel.mutate(id)}
              canceling={cancel.isPending && cancel.variables === slot.slotId}
            />
          ))}

          {slots && slots.length === 0 && (
            <p className="py-16 text-center text-sm text-gray-400">
              진행 중인 공동 주문이 없어요.
            </p>
          )}
        </div>
      </section>

      <div className="px-4 pb-3 pt-3">
        <button
          type="button"
          onClick={() => navigate('/store/recruitments/new')}
          className="h-14 w-full rounded-xl bg-brand-500 text-base font-bold text-white transition-colors hover:bg-brand-600"
        >
          공고 추가하기
        </button>
      </div>
    </div>
  )
}
