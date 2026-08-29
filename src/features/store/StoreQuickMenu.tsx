import {
  ChatBubbleIcon,
  ClipboardPenIcon,
  MenuBookIcon,
  StorefrontIcon,
} from '@/components/ui/icons'

const ITEMS = [
  { key: 'menu', label: '메뉴 관리', icon: MenuBookIcon },
  { key: 'review', label: '리뷰 관리', icon: ChatBubbleIcon },
  { key: 'store', label: '가게 관리', icon: StorefrontIcon },
  { key: 'order', label: '주문 관리', icon: ClipboardPenIcon },
] as const

/** 사장 홈 상단의 '전체 메뉴' 바로가기 (각 화면 시안 나오면 연결) */
export function StoreQuickMenu() {
  return (
    <section className="px-4 pt-3">
      <h2 className="pb-3 text-sm font-bold text-ink">전체 메뉴</h2>
      <ul className="flex justify-between">
        {ITEMS.map(({ key, label, icon: Icon }) => (
          <li key={key}>
            <button
              type="button"
              className="flex w-16 flex-col items-center gap-1.5"
            >
              <Icon className="size-7 text-brand-500" />
              <span className="text-xs font-medium text-ink">{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
