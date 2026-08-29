import type { OrderItem } from '@/types'

/** 참여자가 담은 메뉴를 "김치찌개 1개" 또는 "김치찌개 1개 외 2개" 형태로 요약 */
export function summarizeItems(items?: OrderItem[]): string {
  if (!items || items.length === 0) return '주문 1건'
  const [first, ...rest] = items
  const head = `${first.name} ${first.quantity}개`
  return rest.length ? `${head} 외 ${rest.length}개` : head
}
