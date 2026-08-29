import { PageLoader } from '@/components/ui/Spinner'
import { OrderCard } from '@/features/order/OrderCard'
import { useMyOrders } from '@/features/order/queries'

const ACCEPTED_STATUSES = ['ACCEPTED', 'COOKING', 'DELIVERING', 'COMPLETED']

export function OrdersPage() {
  const { data: orders, isLoading, isError } = useMyOrders()

  const hasAccepted =
    orders?.some((order) => ACCEPTED_STATUSES.includes(order.status)) ?? false

  return (
    <div className="flex-1 space-y-3 p-4">
      {hasAccepted && (
        <div className="flex items-center gap-2 rounded-2xl border border-brand-300 bg-white px-4 py-3 text-sm font-semibold text-ink">
          <span aria-hidden="true">💡</span>
          주문 요청이 수락되었어요!
        </div>
      )}

      {isLoading && <PageLoader />}

      {isError && (
        <p className="py-16 text-center text-sm text-red-500">
          주문 내역을 불러오지 못했어요.
        </p>
      )}

      {orders?.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}

      {orders && orders.length === 0 && (
        <p className="py-20 text-center text-sm text-gray-400">
          아직 참여한 공구가 없어요.
        </p>
      )}
    </div>
  )
}
