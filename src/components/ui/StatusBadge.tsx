import { cn } from '@/lib/cn'
import type { GroupBuyStatus } from '@/types'

const label: Record<GroupBuyStatus, string> = {
  OPEN: '모집중',
  LOCKED: '주문마감',
  ORDERED: '배달중',
  COMPLETED: '완료',
  CANCELED: '취소',
}

const color: Record<GroupBuyStatus, string> = {
  OPEN: 'bg-green-100 text-green-700',
  LOCKED: 'bg-amber-100 text-amber-700',
  ORDERED: 'bg-blue-100 text-blue-700',
  COMPLETED: 'bg-gray-100 text-gray-600',
  CANCELED: 'bg-red-100 text-red-700',
}

export function StatusBadge({ status }: { status: GroupBuyStatus }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold',
        color[status],
      )}
    >
      {label[status]}
    </span>
  )
}
