import { UsersIcon } from '@/components/ui/icons'
import { useNow } from '@/hooks/useNow'
import { cn } from '@/lib/cn'
import { formatCountdown, formatWon } from '@/lib/format'
import type { OwnerSlot } from '@/types'

import { pickupLocationLabel } from './pickupLocation'

interface OwnerSlotCardProps {
  slot: OwnerSlot
  onCancel: (slotId: number) => void
  canceling?: boolean
}

export function OwnerSlotCard({
  slot,
  onCancel,
  canceling = false,
}: OwnerSlotCardProps) {
  const now = useNow()
  const {
    slotId,
    title,
    currentParticipantCount,
    targetParticipantCount,
    pickupLocation,
    deadlineAt,
    status,
    orderSummary,
    totalAmount,
  } = slot

  const isFull = currentParticipantCount >= targetParticipantCount
  // 정원이 찼거나 모집이 끝난 슬롯은 '주문 취소'만, 모집 중이면 카운트다운을 보여줍니다.
  const closed = isFull || status !== 'RECRUITING'

  return (
    <div className="rounded-2xl border border-card-border bg-white p-4">
      <div className="flex items-start justify-between">
        <h3 className="font-bold text-ink">
          {pickupLocationLabel(pickupLocation)}
        </h3>
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold',
            closed ? 'bg-chip text-chip-ink' : 'bg-brand-50 text-brand-500',
          )}
        >
          <UsersIcon className="size-3.5" />
          {currentParticipantCount}/{targetParticipantCount}
        </span>
      </div>

      {closed ? (
        <>
          <p className="pt-1.5 text-sm text-ink-soft">
            {orderSummary ?? title}
            {totalAmount != null && (
              <span className="ml-2 font-bold text-ink">
                {formatWon(totalAmount)}
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={() => onCancel(slotId)}
            disabled={canceling}
            className="mt-3 rounded-lg bg-chip px-3 py-1.5 text-xs font-semibold text-chip-ink disabled:opacity-60"
          >
            주문 취소
          </button>
        </>
      ) : (
        <p className="pt-2 text-sm font-semibold text-brand-500">
          공동 주문 마감까지 {formatCountdown(deadlineAt, now)}
        </p>
      )}
    </div>
  )
}
