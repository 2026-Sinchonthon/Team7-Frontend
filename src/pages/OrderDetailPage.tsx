import { useNavigate, useParams } from 'react-router-dom'

import { PageLoader } from '@/components/ui/Spinner'
import { ChevronLeftIcon } from '@/components/ui/icons'
import { useGroupBuyDetail } from '@/features/groupbuy/queries'
import { OrderSummaryCard } from '@/features/order/OrderSummaryCard'
import { useOrder } from '@/features/order/queries'

export function OrderDetailPage() {
  const { orderId = '' } = useParams()
  const navigate = useNavigate()

  const { data: order, isLoading, isError } = useOrder(orderId)
  const { data: groupBuy } = useGroupBuyDetail(order?.groupBuyId ?? '')

  return (
    <div className="flex-1">
      <header className="sticky top-0 z-10 flex items-center border-b border-gray-100 bg-white px-2 py-2.5">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="뒤로"
          className="grid size-9 place-items-center text-ink"
        >
          <ChevronLeftIcon className="size-6" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-ink">결제</h1>
        <span className="size-9" aria-hidden="true" />
      </header>

      <div className="p-4">
        {isError && (
          <p className="text-sm text-red-500">주문 정보를 불러오지 못했어요.</p>
        )}
        {(isLoading || (order && !groupBuy)) && <PageLoader />}
        {groupBuy && <OrderSummaryCard groupBuy={groupBuy} />}
      </div>
    </div>
  )
}
