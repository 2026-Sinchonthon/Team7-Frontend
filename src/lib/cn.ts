type ClassValue = string | number | false | null | undefined

/** 조건부 className 을 합칩니다. (clsx 의 초경량 버전) */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
