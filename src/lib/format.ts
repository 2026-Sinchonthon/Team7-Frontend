const wonFormatter = new Intl.NumberFormat('ko-KR')

export function formatWon(value: number): string {
  return `${wonFormatter.format(value)}원`
}

/** 마감까지 남은 시간을 "3시간 20분", "12분", "마감" 형태로 반환 */
export function formatRemaining(deadlineIso: string, now = Date.now()): string {
  const diffMs = new Date(deadlineIso).getTime() - now
  if (diffMs <= 0) return '마감'

  const minutes = Math.floor(diffMs / 60_000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return `${days}일 ${hours % 24}시간`
  if (hours > 0) return `${hours}시간 ${minutes % 60}분`
  return `${minutes}분`
}

/** 마감까지 남은 시간을 "00:16:59" (HH:MM:SS) 형태로 반환. 지난 경우 "00:00:00" */
export function formatCountdown(deadlineIso: string, now = Date.now()): string {
  const totalSec = Math.max(
    0,
    Math.floor((new Date(deadlineIso).getTime() - now) / 1000),
  )
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(Math.floor(totalSec / 3600))}:${pad(
    Math.floor((totalSec % 3600) / 60),
  )}:${pad(totalSec % 60)}`
}

/** 이름/닉네임을 첫 글자만 남기고 마스킹 ("정민수" → "정**") */
export function maskName(name: string): string {
  const [first] = [...name]
  return first ? `${first}**` : ''
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('ko-KR', {
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
