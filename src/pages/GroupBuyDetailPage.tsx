import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { StickyActionBar } from '@/components/layout/StickyActionBar'
import { Button } from '@/components/ui/Button'
import { PageLoader } from '@/components/ui/Spinner'
import { MinusIcon, PlusIcon } from '@/components/ui/icons'
import { useConfirmOrder, useGroupBuyDetail } from '@/features/groupbuy/queries'
import { formatWon } from '@/lib/format'

export function GroupBuyDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, isError } = useGroupBuyDetail(id)
  const confirmOrder = useConfirmOrder(id)

  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [imageFailed, setImageFailed] = useState(false)

  const total = useMemo(
    () =>
      data?.menu.reduce(
        (sum, item) => sum + (quantities[item.id] ?? 0) * item.price,
        0,
      ) ?? 0,
    [data, quantities],
  )

  if (isLoading) return <PageLoader />
  if (isError || !data) {
    return (
      <p className="p-4 text-sm text-red-500">공구 정보를 불러오지 못했어요.</p>
    )
  }

  const joined = data.joined ?? false

  const setQty = (itemId: string, next: number) =>
    setQuantities((prev) => ({ ...prev, [itemId]: Math.max(0, next) }))

  const handleConfirm = () => {
    const items = data.menu
      .filter((item) => (quantities[item.id] ?? 0) > 0)
      .map((item) => ({
        menuId: item.id,
        name: item.name,
        quantity: quantities[item.id],
        price: item.price,
      }))
    confirmOrder.mutate(items, {
      onSuccess: () => {
        setQuantities({})
        navigate(`/group-buys/${id}/order`)
      },
    })
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* 히어로 이미지 + 참여 안내 배너 */}
      <div className="relative">
        {data.storeImageUrl && !imageFailed ? (
          <img
            src={data.storeImageUrl}
            alt=""
            className="h-60 w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="h-60 w-full bg-linear-to-br from-brand-500 to-brand-yellow" />
        )}

        {joined && (
          <div className="absolute inset-x-4 top-3 flex items-center gap-2 rounded-2xl border border-brand-300 bg-white px-4 py-3 text-sm font-semibold text-ink shadow-md">
            <span aria-hidden="true">💡</span>
            단체 주문에 참여했어요!
          </div>
        )}
      </div>

      {/* 가게 정보 */}
      <div className="px-4 pt-5">
        <h1 className="text-2xl font-extrabold text-ink">{data.storeName}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
          {data.storeDescription}
        </p>
      </div>

      {/* 메뉴 선택 */}
      <div className="p-4">
        <ul className="divide-y divide-gray-100 rounded-2xl border border-card-border bg-white">
          {data.menu.map((item) => {
            const qty = quantities[item.id] ?? 0
            return (
              <li
                key={item.id}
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
                    onClick={() => setQty(item.id, qty - 1)}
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
                    onClick={() => setQty(item.id, qty + 1)}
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
          disabled={total === 0 || confirmOrder.isPending}
        >
          {confirmOrder.isPending
            ? '주문 확정 중...'
            : `${formatWon(total)} 주문 확정하기`}
        </Button>
      </StickyActionBar>
    </div>
  )
}
