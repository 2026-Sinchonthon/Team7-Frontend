import type { PickupLocation } from '@/types'

/** 픽업 장소 코드 → 표시용 한글명 (백엔드 enum 확정 전 임시 매핑) */
const PICKUP_LOCATION_LABEL: Record<string, string> = {
  YONSEI_MAIN_GATE: '연세대학교',
  SOGANG_MAIN_GATE: '서강대학교',
  EWHA_MAIN_GATE: '이화여자대학교',
  HONGIK_MAIN_GATE: '홍익대학교',
  MYONGJI_MAIN_GATE: '명지대학교',
}

export function pickupLocationLabel(code: PickupLocation): string {
  return PICKUP_LOCATION_LABEL[code] ?? code
}

/** 학교 한글명 → 픽업 장소 코드 (요청 body 의 pickupLocation 값) */
const UNIVERSITY_TO_PICKUP_LOCATION: Record<string, string> = {
  연세대학교: 'YONSEI_MAIN_GATE',
  서강대학교: 'SOGANG_MAIN_GATE',
  이화여자대학교: 'EWHA_MAIN_GATE',
  홍익대학교: 'HONGIK_MAIN_GATE',
  명지대학교: 'MYONGJI_MAIN_GATE',
}

export function toPickupLocation(university: string): string {
  return UNIVERSITY_TO_PICKUP_LOCATION[university] ?? university
}

/** 수령 장소 세부 지점 (학교별 게이트 — 백엔드 확정 전 시안 기준 임시) */
export const DEFAULT_PICKUP_SPOTS = ['정문', '후문', '서문', '동문']

const PICKUP_SPOTS_BY_UNIVERSITY: Record<string, string[]> = {
  연세대학교: ['정문', '백양누리 앞', '서문', '동문'],
}

export function pickupSpots(university: string): string[] {
  return PICKUP_SPOTS_BY_UNIVERSITY[university] ?? DEFAULT_PICKUP_SPOTS
}
