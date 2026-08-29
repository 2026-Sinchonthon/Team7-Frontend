import { cn } from '@/lib/cn'
import type { OrderStatus } from '@/types'

const LABEL: Record<OrderStatus, string> = {
  REQUESTED: '요청 대기 중',
  ACCEPTED: '요청 수락됨',
  COOKING: '조리 중',
  DELIVERING: '배달 중',
  COMPLETED: '수령 완료',
  CANCELED: '취소됨',
}

const COLOR: Record<OrderStatus, string> = {
  REQUESTED: 'bg-brand-50 text-brand-600',
  ACCEPTED: 'bg-blue-100 text-blue-700',
  COOKING: 'bg-amber-100 text-amber-700',
  DELIVERING: 'bg-green-100 text-green-700',
  COMPLETED: 'bg-gray-100 text-gray-500',
  CANCELED: 'bg-red-100 text-red-600',
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold',
        COLOR[status],
      )}
    >
      {LABEL[status]}
    </span>
  )
}
