import { Link } from 'react-router-dom'

import { HeartIcon, PinIcon, UsersIcon } from '@/components/ui/icons'
import { formatRemaining, formatWon } from '@/lib/format'
import type { GroupBuy } from '@/types'

export function GroupBuyCard({ groupBuy }: { groupBuy: GroupBuy }) {
  const funded = Math.min(
    100,
    Math.round((groupBuy.currentAmount / groupBuy.minOrderAmount) * 100),
  )
  const remaining = formatRemaining(groupBuy.deadline)

  return (
    <Link
      to={`/group-buys/${groupBuy.id}`}
      className="block overflow-hidden rounded-2xl border border-card-border bg-white"
    >
      <div className="aspect-[16/7] w-full">
        {groupBuy.thumbnailUrl ? (
          <img
            src={groupBuy.thumbnailUrl}
            alt=""
            className="size-full object-cover"
          />
        ) : (
          <div className="size-full bg-linear-to-br from-brand-500 to-brand-yellow" />
        )}
      </div>

      <div className="space-y-1.5 p-4">
        <h3 className="font-bold text-ink">{groupBuy.title}</h3>

        <p className="text-sm text-ink-soft">
          {groupBuy.storeName} · 배달팁 {formatWon(groupBuy.deliveryFee)} · 최소{' '}
          {formatWon(groupBuy.minOrderAmount)}
        </p>

        <p className="flex items-center gap-1 text-sm text-ink">
          <PinIcon className="size-4 shrink-0 text-ink-soft" />
          <span className="truncate">{groupBuy.meetupPlace}</span>
          <span className="shrink-0 text-ink-soft">
            · {remaining === '마감' ? '모집 마감' : `${remaining} 후 마감`}
          </span>
        </p>

        <div className="flex items-center gap-3 pt-1">
          <span className="inline-flex items-center gap-1 rounded-md bg-chip px-2 py-1 text-xs font-semibold text-chip-ink">
            <UsersIcon className="size-3.5" />
            {groupBuy.participantCount}/{groupBuy.capacity}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-chip-ink">
            <HeartIcon className="size-3.5" />
            {groupBuy.likeCount}
          </span>
        </div>
      </div>

      <div className="mx-4 mb-4 h-1.5 overflow-hidden rounded-full bg-track">
        <div
          className="h-full rounded-full bg-brand-500"
          style={{ width: `${funded}%` }}
        />
      </div>
    </Link>
  )
}
