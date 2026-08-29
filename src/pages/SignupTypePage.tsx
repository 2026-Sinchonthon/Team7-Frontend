import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { BackHeader } from '@/components/layout/BackHeader'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import type { MemberRole } from '@/stores/authStore'

const TYPES: { role: MemberRole; label: string; path: string }[] = [
  { role: 'STORE', label: '사장', path: '/signup/store' },
  { role: 'STUDENT', label: '학생', path: '/signup/student' },
]

export function SignupTypePage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<MemberRole | null>(null)

  const onSubmit = () => {
    const target = TYPES.find((t) => t.role === selected)
    if (target) navigate(target.path)
  }

  return (
    <div className="flex flex-1 flex-col">
      <BackHeader title="회원가입" />

      <div className="flex-1 px-5 pt-4">
        <h2 className="pb-8 text-xl font-extrabold text-ink">
          이용 유형을 선택해 주세요
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {TYPES.map((type) => (
            <button
              key={type.role}
              type="button"
              onClick={() => setSelected(type.role)}
              aria-pressed={selected === type.role}
              className={cn(
                'flex aspect-square items-center justify-center rounded-2xl border-2 text-lg font-bold transition-colors',
                selected === type.role
                  ? 'border-brand-500 bg-brand-50 text-brand-600'
                  : 'border-transparent bg-chip text-gray-500',
              )}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      <footer className="sticky bottom-0 bg-white p-4">
        <Button
          size="xl"
          className="w-full"
          disabled={!selected}
          onClick={onSubmit}
        >
          완료
        </Button>
      </footer>
    </div>
  )
}
