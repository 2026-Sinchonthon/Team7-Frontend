import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { StickyActionBar } from '@/components/layout/StickyActionBar'
import { Button } from '@/components/ui/Button'
import { PageLoader } from '@/components/ui/Spinner'
import { MinusIcon, PlusIcon } from '@/components/ui/icons'
import {
  useCreateDraftOrder,
  useRecruitmentDetail,
} from '@/features/recruitment/queries'
import { formatWon } from '@/lib/format'

export function GroupBuyDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, isError } = useRecruitmentDetail(id)
  const draftOrder = useCreateDraftOrder(id)

  const [quantities, setQuantities] = useState<Record<string, number>>({})

  const total = useMemo(
    () =>
      data?.menus.reduce(
        (sum, item) => sum + (quantities[item.menuId] ?? 0) * item.price,
        0,
      ) ?? 0,
    [data, quantities],
  )

  if (isLoading) return <PageLoader />
  if (isError || !data) {
    return (
      <p className="p-4 text-sm text-red-500">가게 정보를 불러오지 못했어요.</p>
    )
  }

  const setQty = (menuId: number, next: number) =>
    setQuantities((prev) => ({ ...prev, [menuId]: Math.max(0, next) }))

  const handleConfirm = () => {
    const items = data.menus
      .filter((item) => (quantities[item.menuId] ?? 0) > 0)
      .map((item) => ({
        menuId: item.menuId,
        quantity: quantities[item.menuId],
      }))
    draftOrder.mutate(items, {
      onSuccess: () => {
        setQuantities({})
        navigate(`/group-buys/${id}/order`)
      },
    })
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* 히어로 이미지 (상세 API 에 이미지 없음 → 그라데이션) */}
      <div className="h-60 w-full bg-linear-to-br from-brand-500 to-brand-yellow" />

      {/* 가게 정보 */}
      <div className="px-4 pt-5">
        <h1 className="text-2xl font-extrabold text-ink">{data.storeName}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
          {data.description}
        </p>
      </div>

      {/* 메뉴 선택 */}
      <div className="p-4">
        <ul className="divide-y divide-gray-100 rounded-2xl border border-card-border bg-white">
          {data.menus.map((item) => {
            const qty = quantities[item.menuId] ?? 0
            return (
              <li
                key={item.menuId}
                className="flex items-center justify-between px-4 py-4"
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-sm text-ink">{item.name}</span>
                  <span className="text-sm font-bold text-ink">
                    {formatWon(item.price)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label={`${item.name} 1개 빼기`}
                    onClick={() => setQty(item.menuId, qty - 1)}
                    disabled={qty === 0}
                    className="grid size-7 place-items-center rounded-full bg-gray-100 text-gray-400 disabled:opacity-40"
                  >
                    <MinusIcon className="size-3.5" />
                  </button>
                  <span className="w-4 text-center text-sm font-semibold tabular-nums text-ink">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`${item.name} 1개 담기`}
                    onClick={() => setQty(item.menuId, qty + 1)}
                    className="grid size-7 place-items-center rounded-full bg-chip-ink text-white"
                  >
                    <PlusIcon className="size-3.5" />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {/* 하단 고정: 주문 확정 버튼 + 탭 바 */}
      <StickyActionBar>
        <Button
          size="xl"
          className="w-full rounded-xl"
          onClick={handleConfirm}
          disabled={total === 0 || draftOrder.isPending}
        >
          {draftOrder.isPending
            ? '주문 확정 중...'
            : `${formatWon(total)} 주문 확정하기`}
        </Button>
      </StickyActionBar>
    </div>
  )
}
