import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { BackHeader } from '@/components/layout/BackHeader'
import { Button } from '@/components/ui/Button'
import { ALLOWED_UNIVERSITIES } from '@/features/auth/api'
import { randomLoginId } from '@/features/auth/loginId'
import { useStudentSignup } from '@/features/auth/queries'
import { SignupField } from '@/features/auth/SignupField'

export function StudentSignupPage() {
  const navigate = useNavigate()
  const signup = useStudentSignup()

  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [university, setUniversity] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await signup.mutateAsync({
      loginId,
      password,
      phoneNumber,
      university,
      nickname: loginId,
    })
    navigate('/login', { replace: true })
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-1 flex-col">
      <BackHeader title="회원가입" />

      <div className="flex-1 space-y-5 px-5 pt-4">
        <SignupField label="아이디">
          <div className="flex gap-2">
            <input
              required
              placeholder="예: 신데렐라"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              className="input"
            />
            <Button
              variant="secondary"
              size="md"
              className="shrink-0"
              onClick={() => setLoginId(randomLoginId())}
            >
              자동 생성
            </Button>
          </div>
        </SignupField>

        <SignupField label="비밀번호">
          <input
            type="password"
            required
            placeholder="비밀번호를 입력해 주세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />
        </SignupField>

        <SignupField label="전화번호">
          <input
            type="tel"
            required
            placeholder="예: 010-5117-1559"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="input"
          />
        </SignupField>

        <SignupField label="학교">
          <input
            required
            list="university-options"
            placeholder="예: 서강대학교"
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
            className="input"
          />
          <datalist id="university-options">
            {ALLOWED_UNIVERSITIES.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
          <span className="text-xs font-normal text-gray-400">
            제휴 대학: {ALLOWED_UNIVERSITIES.join(', ')}
          </span>
        </SignupField>

        {signup.isError && (
          <p className="text-sm text-red-500">
            {(signup.error as Error).message}
          </p>
        )}
      </div>

      <footer className="sticky bottom-0 bg-white p-4">
        <Button
          type="submit"
          size="xl"
          className="w-full"
          disabled={signup.isPending}
        >
          {signup.isPending ? '가입 중...' : '완료'}
        </Button>
      </footer>
    </form>
  )
}
