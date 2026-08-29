import { type FormEvent, type ReactNode, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { ApiError } from '@/api/client'
import { BackHeader } from '@/components/layout/BackHeader'
import { Button } from '@/components/ui/Button'
import { MinusIcon, PlusIcon } from '@/components/ui/icons'
import { ALLOWED_UNIVERSITIES } from '@/features/auth/api'
import { pickupSpots, toPickupLocation } from '@/features/store/pickupLocation'
import { useCreateRecruitment } from '@/features/store/queries'
import { cn } from '@/lib/cn'

const pad = (n: number) => String(n).padStart(2, '0')
const hhmm = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`

/** 오늘 날짜 "yyyy-MM-dd" (로컬 기준) */
function todayStr(): string {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function apiErrorText(error: unknown): string {
  if (error instanceof ApiError) {
    return error.code ? `[${error.code}] ${error.message}` : error.message
  }
  return error instanceof Error ? error.message : '요청에 실패했어요.'
}

export function CreateRecruitmentPage() {
  const navigate = useNavigate()
  const create = useCreateRecruitment()

  const [university, setUniversity] = useState('')
  const [storeIntro, setStoreIntro] = useState('')
  const [targetCount, setTargetCount] = useState(1)
  const [discountRate, setDiscountRate] = useState('')
  const [minOrderAmount, setMinOrderAmount] = useState('')
  const [pickupUniversity, setPickupUniversity] = useState<string>(
    ALLOWED_UNIVERSITIES[0],
  )
  const [pickupSpot, setPickupSpot] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [pickupTime, setPickupTime] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const spots = pickupSpots(pickupUniversity)

  // 수령 시각 · 마감 시각(수령 30분 전) 미리보기
  const pickupAtDate =
    pickupDate && pickupTime
      ? new Date(`${pickupDate}T${pickupTime}:00`)
      : null
  const pickupTimeValid =
    pickupAtDate != null &&
    !Number.isNaN(pickupAtDate.getTime()) &&
    (pickupAtDate.getMinutes() === 0 || pickupAtDate.getMinutes() === 30)
  const deadlinePreview =
    pickupTimeValid && pickupAtDate
      ? hhmm(new Date(pickupAtDate.getTime() - 30 * 60 * 1000))
      : null

  const onAmountChange = (value: string) => {
    const digits = value.replace(/\D/g, '')
    setMinOrderAmount(digits ? Number(digits).toLocaleString('ko-KR') : '')
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError(null)
    if (!university) return

    if (!pickupTimeValid || !pickupAtDate) {
      setFormError('수령 시간은 00분 또는 30분만 선택할 수 있어요.')
      return
    }
    if (pickupAtDate.getTime() < Date.now() + 30 * 60 * 1000) {
      setFormError('현재 시각으로부터 30분 이후 시간만 선택할 수 있어요.')
      return
    }

    try {
      await create.mutateAsync({
        title: `${university} 공동주문`,
        content: storeIntro,
        targetParticipantCount: targetCount,
        discountRate: Number(discountRate) || 0,
        pickupLocation: toPickupLocation(pickupUniversity),
        // 선택한 날짜 + 시간을 합쳐 전송 ("yyyy-MM-ddTHH:mm:ss", 한국 시간)
        pickupAt: `${pickupDate}T${pickupTime}:00`,
      })
      navigate('/store', { replace: true })
    } catch {
      // 에러 메시지는 create.error 로 표시
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-1 flex-col">
      <BackHeader title="공동 주문 모집하기" />

      <div className="flex-1 space-y-7 px-5 pb-4 pt-3">
        <Field label="진행할 학교 (1개 선택)">
          <div className="space-y-2">
            {ALLOWED_UNIVERSITIES.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setUniversity(name)}
                className={cn(
                  'flex h-12 w-full items-center rounded-xl border px-4 text-sm transition-colors',
                  university === name
                    ? 'border-brand-500 font-semibold text-ink'
                    : 'border-card-border text-ink-soft',
                )}
              >
                {name}
              </button>
            ))}
          </div>
        </Field>

        <div className="space-y-6">
          <h2 className="text-sm font-bold text-ink">상세 설명</h2>

          <Field label="가게 소개">
            <textarea
              required
              rows={3}
              value={storeIntro}
              onChange={(e) => setStoreIntro(e.target.value)}
              placeholder="가게 한 줄 소개를 작성해주세요"
              className="input resize-none"
            />
          </Field>

          <Field label="목표 인원 수">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setTargetCount((n) => Math.max(1, n - 1))}
                aria-label="인원 줄이기"
                className="grid size-9 place-items-center rounded-full border border-card-border text-ink-soft"
              >
                <MinusIcon className="size-4" />
              </button>
              <span className="min-w-6 text-center text-base font-bold text-ink">
                {targetCount}
              </span>
              <button
                type="button"
                onClick={() => setTargetCount((n) => n + 1)}
                aria-label="인원 늘리기"
                className="grid size-9 place-items-center rounded-full bg-ink text-white"
              >
                <PlusIcon className="size-4" />
              </button>
            </div>
          </Field>

          <Field label="할인율">
            <div className="flex items-center gap-2">
              <input
                required
                inputMode="numeric"
                value={discountRate}
                onChange={(e) =>
                  setDiscountRate(e.target.value.replace(/\D/g, '').slice(0, 3))
                }
                placeholder="예) 10"
                className="input"
              />
              <span className="shrink-0 text-sm text-ink-soft">%</span>
            </div>
          </Field>

          <Field label="최소 주문 금액">
            <div className="flex items-center gap-2">
              <input
                required
                inputMode="numeric"
                value={minOrderAmount}
                onChange={(e) => onAmountChange(e.target.value)}
                placeholder="예) 13,000"
                className="input"
              />
              <span className="shrink-0 text-sm text-ink-soft">원</span>
            </div>
          </Field>

          <Field label="수령 장소">
            <div className="space-y-2">
              <select
                value={pickupUniversity}
                onChange={(e) => {
                  setPickupUniversity(e.target.value)
                  setPickupSpot('')
                }}
                className="input appearance-none bg-white"
              >
                {ALLOWED_UNIVERSITIES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <select
                value={pickupSpot || spots[0]}
                onChange={(e) => setPickupSpot(e.target.value)}
                className="input appearance-none bg-white"
              >
                {spots.map((spot) => (
                  <option key={spot} value={spot}>
                    {spot}
                  </option>
                ))}
              </select>
            </div>
          </Field>

          <Field label="수령 시간">
            <div className="space-y-2">
              <input
                required
                type="date"
                min={todayStr()}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="input"
              />
              <input
                required
                type="time"
                step={1800}
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="input"
              />
            </div>
            <p className="text-xs font-normal text-gray-400">
              30분 단위로만 선택할 수 있어요.
            </p>
            {deadlinePreview && (
              <div className="rounded-xl bg-chip px-4 py-3 text-sm">
                <p className="flex justify-between text-ink-soft">
                  <span>모집 마감</span>
                  <span className="font-semibold text-ink">
                    {deadlinePreview}
                  </span>
                </p>
                <p className="flex justify-between pt-1 text-ink-soft">
                  <span>수령 예정</span>
                  <span className="font-semibold text-ink">{pickupTime}</span>
                </p>
              </div>
            )}
          </Field>
        </div>

        {(formError || create.isError) && (
          <p className="text-sm text-red-500">
            {formError ?? apiErrorText(create.error)}
          </p>
        )}
      </div>

      <footer className="sticky bottom-0 bg-white p-4">
        <Button
          type="submit"
          size="xl"
          className="w-full rounded-2xl"
          disabled={
            create.isPending || !university || !pickupDate || !pickupTime
          }
        >
          {create.isPending ? '추가 중...' : '공고 추가하기'}
        </Button>
      </footer>
    </form>
  )
}

/** 라벨 + 필수(*) 배지가 있는 폼 필드 */
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-2.5">
      <span className="text-sm font-bold text-ink">
        {label}
        <span className="ml-1 text-brand-500">*</span>
      </span>
      {children}
    </label>
  )
}
