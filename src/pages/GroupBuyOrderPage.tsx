import { useNavigate, useParams } from 'react-router-dom'

import { StickyActionBar } from '@/components/layout/StickyActionBar'
import { Button } from '@/components/ui/Button'
import { PageLoader } from '@/components/ui/Spinner'
import { OrderSummaryCard } from '@/features/order/OrderSummaryCard'
import { useGroupBuyDetail, usePayOrder } from '@/features/groupbuy/queries'

export function GroupBuyOrderPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, isError } = useGroupBuyDetail(id)
  const payOrder = usePayOrder(id)

  if (isLoading) return <PageLoader />
  if (isError || !data) {
    return (
      <p className="p-4 text-sm text-red-500">주문 정보를 불러오지 못했어요.</p>
    )
  }

  const handlePay = () => {
    payOrder.mutate(undefined, { onSuccess: () => navigate('/orders') })
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="space-y-4 p-4">
        <div className="flex items-center gap-2 rounded-2xl border border-brand-300 bg-white px-4 py-3 text-sm font-semibold text-ink">
          <span aria-hidden="true">💡</span>
          단체 주문에 참여했어요!
        </div>

        <OrderSummaryCard groupBuy={data} />
      </div>

      <StickyActionBar>
        <Button
          size="xl"
          className="w-full rounded-xl"
          onClick={handlePay}
          disabled={payOrder.isPending || data.paid}
        >
          {data.paid
            ? '결제 완료'
            : payOrder.isPending
              ? '결제 중...'
              : '결제하기'}
        </Button>
      </StickyActionBar>
    </div>
  )
}
