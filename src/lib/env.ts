/**
 * 환경변수 접근을 한 곳으로 모읍니다.
 * 개발 시에는 Vite 프록시(`/api`)를 그대로 사용하고,
 * 배포 환경에서는 VITE_API_BASE_URL 을 절대 URL로 지정하세요.
 */
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
  /** 개발 중 백엔드 없이 MSW 목 데이터를 사용할지 (기본: 개발 환경에서 on) */
  useMock: import.meta.env.DEV && import.meta.env.VITE_ENABLE_MOCK !== 'false',
} as const
