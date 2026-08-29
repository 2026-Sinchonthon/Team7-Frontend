import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-4xl font-extrabold text-gray-300">404</p>
      <p className="text-gray-500">페이지를 찾을 수 없어요.</p>
      <Link to="/">
        <Button variant="secondary">홈으로</Button>
      </Link>
    </div>
  )
}
