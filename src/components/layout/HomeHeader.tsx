import { ChevronDownIcon } from '@/components/ui/icons'

interface HomeHeaderProps {
  area: string
  onSelectArea?: () => void
}

export function HomeHeader({ area, onSelectArea }: HomeHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-2 bg-white px-4 pb-2 pt-3 shadow-[0_2px_16px_rgba(0,0,0,0.04)]">
      <img
        src="/main_logo.svg"
        alt="신촌턴 공구"
        className="size-8 shrink-0"
        width={32}
        height={32}
      />
      <button
        type="button"
        onClick={onSelectArea}
        className="flex items-center gap-1"
      >
        <span className="text-xl font-extrabold text-[#191d1f]">{area}</span>
        <ChevronDownIcon className="size-5 text-ink" />
      </button>
    </header>
  )
}
