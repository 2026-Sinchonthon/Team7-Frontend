import { useEffect, useState } from 'react'

/** 일정 간격(기본 1초)마다 갱신되는 현재 시각(ms). 카운트다운 표시에 사용합니다. */
export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])

  return now
}
