import { type FormEvent, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { useLogin } from '@/features/auth/queries'

interface LocationState {
  from?: { pathname: string }
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useLogin()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const redirectTo =
    (location.state as LocationState | null)?.from?.pathname ?? '/'

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await login.mutateAsync({ email, password })
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="mx-auto max-w-sm space-y-5 py-8">
      <h1 className="text-center text-xl font-extrabold">로그인</h1>

      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="email"
          required
          placeholder="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />
        <input
          type="password"
          required
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
        />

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
    </div>
  )
}
