import { Link } from 'react-router-dom'

import { UsersIcon } from '@/components/ui/icons'
import { formatRemaining } from '@/lib/format'
import type { Recruitment } from '@/types'

export function RecruitmentCard({ recruitment }: { recruitment: Recruitment }) {
  const { participantCount, targetParticipantCount } = recruitment
  const progress = Math.min(
    100,
    Math.round((participantCount / Math.max(1, targetParticipantCount)) * 100),
  )
  const remaining = formatRemaining(recruitment.orderDeadlineAt)

  return (
    <Link
      to={`/group-buys/${recruitment.recruitmentId}`}
      className="block overflow-hidden rounded-2xl border border-card-border bg-white"
    >
      <div className="aspect-[16/7] w-full">
        {recruitment.imageUrl ? (
          <img
            src={recruitment.imageUrl}
            alt=""
            className="size-full object-cover"
          />
        ) : (
          <div className="size-full bg-linear-to-br from-brand-500 to-brand-yellow" />
        )}
      </div>

      <div className="space-y-2 p-4">
        <h3 className="font-bold text-ink">{recruitment.restaurantName}</h3>

        <div className="flex items-center justify-between text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1 font-semibold text-chip-ink">
            <UsersIcon className="size-3.5" />
            {participantCount}/{targetParticipantCount}명
          </span>
          <span>
            ⏰ {remaining === '마감' ? '모집 마감' : `${remaining} 후 마감`}
          </span>
        </div>
      </div>

      <div className="mx-4 mb-4 h-1.5 overflow-hidden rounded-full bg-track">
        <div
          className="h-full rounded-full bg-brand-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </Link>
  )
}
