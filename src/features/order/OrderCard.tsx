import { Link } from 'react-router-dom'

import { OrderStatusBadge } from '@/components/ui/OrderStatusBadge'
import { formatWon } from '@/lib/format'
import type { MyOrder } from '@/types'

export function OrderCard({ order }: { order: MyOrder }) {
  return (
    <Link
      to={`/orders/${order.id}`}
      className="block rounded-2xl border border-card-border bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-extrabold text-ink">{order.storeName}</h3>
        <OrderStatusBadge status={order.status} />
      </div>
      <div className="mt-1.5 flex items-end justify-between gap-3">
        <span className="text-sm text-ink-soft">{order.summary}</span>
        <span className="shrink-0 font-bold text-ink">
          {formatWon(order.amount)}
        </span>
      </div>
    </Link>
  )
}
