import { PinIcon } from '@/components/ui/icons'
import { formatWon, maskName } from '@/lib/format'
import type { GroupBuyDetail } from '@/types'

import { summarizeItems } from './summary'

/** 단체 주문의 가게 정보 + 참여자별 상세 내역 카드 */
export function OrderSummaryCard({ groupBuy }: { groupBuy: GroupBuyDetail }) {
  const rows = groupBuy.participants.filter(
    (p) => (p.items?.length ?? 0) > 0 || p.amount > 0,
  )

  return (
    <div className="rounded-2xl border border-card-border bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
      <h2 className="text-lg font-extrabold text-ink">{groupBuy.storeName}</h2>
      <p className="mt-1.5 flex items-center gap-1 text-sm text-ink-soft">
        <PinIcon className="size-4" />
        {groupBuy.meetupPlace}
      </p>
      <p className="mt-1 text-sm text-ink-soft">
        주문 번호 : {groupBuy.orderNo}
      </p>

      <hr className="my-4 border-gray-100" />

      <p className="text-xs text-ink-soft">상세 주문 내역</p>
      <ul className="mt-1 divide-y divide-gray-100">
        {rows.map((participant) => (
          <li key={participant.userId} className="py-3.5">
            <div className="flex items-start justify-between gap-3">
              <span className="text-[15px] font-medium text-ink">
                {summarizeItems(participant.items)}
              </span>
              <span className="shrink-0 text-[15px] font-bold text-ink">
                {formatWon(participant.amount)}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-ink-soft">
              {maskName(participant.nickname)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
