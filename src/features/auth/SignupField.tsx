import type { ReactNode } from 'react'

/** 회원가입 폼의 라벨 + 필수 배지 + 입력 영역 */
export function SignupField({
  label,
  required = true,
  children,
}: {
  label: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-bold text-ink">
        {label}
        {required && (
          <span className="ml-1 text-xs font-medium text-brand-500">필수</span>
        )}
      </span>
      {children}
    </label>
  )
}
