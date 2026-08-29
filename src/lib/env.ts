/**
 * 환경변수 접근을 한 곳으로 모읍니다.
 * 개발 시에는 Vite 프록시(`/api`)를 그대로 사용하고,
 * 배포 환경에서는 VITE_API_BASE_URL 을 절대 URL로 지정하세요.
 */
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
  /**
   * MSW 목 데이터 사용 여부.
   * - `VITE_ENABLE_MOCK=true` 이면 배포(프로덕션 빌드)에서도 목을 켠다 (백엔드 없이 데모).
   * - 개발 모드에서는 `VITE_ENABLE_MOCK=false` 로 명시하지 않는 한 기본 on.
   */
  useMock:
    import.meta.env.VITE_ENABLE_MOCK === 'true' ||
    (import.meta.env.DEV && import.meta.env.VITE_ENABLE_MOCK !== 'false'),
} as const
