import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '@/app/App'
import { env } from '@/lib/env'
import '@/index.css'

async function bootstrap() {
  // env.useMock 이 true 면 배포(프로덕션 빌드)에서도 MSW 목을 켭니다.
  // (VITE_ENABLE_MOCK=true → 백엔드 없이 목 데이터로 동작하는 데모 배포)
  if (env.useMock) {
    const { startMockWorker } = await import('@/mocks/browser')
    await startMockWorker()
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void bootstrap()
