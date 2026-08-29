import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { useLogin } from '@/features/auth/queries'

const SNS_PROVIDERS = [
  { key: 'kakao', label: '카카오', className: 'bg-[#FEE500] text-[#191600]' },
  { key: 'naver', label: '네이버', className: 'bg-[#03C75A] text-white' },
  {
    key: 'google',
    label: '구글',
    className: 'border border-gray-300 bg-white text-gray-600',
  },
] as const

export function LoginPage() {
  const navigate = useNavigate()
  const login = useLogin()

  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const result = await login.mutateAsync({ loginId, password })
    navigate(result.redirectPath, { replace: true })
  }

  return (
    <div className="flex flex-1 flex-col px-6 py-10">
      <div className="flex flex-col items-center gap-3 pb-9 pt-6">
        <img src="/main_logo.svg" alt="모아모아" className="size-14" />
        <p className="text-2xl font-extrabold text-ink">모아모아</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-gray-600">아이디</span>
          <input
            required
            placeholder="아이디를 입력해 주세요"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            className="input"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-gray-600">비밀번호</span>
          <input
            type="password"
            required
            placeholder="비밀번호를 입력해 주세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />
        </label>

        {login.isError && (
          <p className="text-sm text-red-500">
            {(login.error as Error).message}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={login.isPending}
        >
          {login.isPending ? '로그인 중...' : '로그인'}
        </Button>
      </form>

      <div className="flex items-center justify-center gap-3 pt-4 text-sm text-gray-500">
        <button type="button" className="hover:text-gray-700">
          아이디 찾기
        </button>
        <span className="text-gray-300">|</span>
        <button type="button" className="hover:text-gray-700">
          비밀번호 찾기
        </button>
        <span className="text-gray-300">|</span>
        <Link
          to="/signup"
          className="font-medium text-ink hover:text-brand-600"
        >
          회원가입
        </Link>
      </div>

      <div className="mt-auto pt-10">
        <div className="flex items-center gap-3 pb-5 text-xs text-gray-400">
          <span className="h-px flex-1 bg-gray-200" />
          SNS 계정으로 시작
          <span className="h-px flex-1 bg-gray-200" />
        </div>
        <div className="flex justify-center gap-4">
          {SNS_PROVIDERS.map((provider) => (
            <button
              key={provider.key}
              type="button"
              aria-label={`${provider.label} 계정으로 시작`}
              className={`grid size-12 place-items-center rounded-full text-xs font-semibold ${provider.className}`}
            >
              {provider.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
