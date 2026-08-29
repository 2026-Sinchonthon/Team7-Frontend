# 신촌턴 공구 (Team7-Frontend)

배달 공동구매(공구) 플랫폼 프런트엔드. 같이 시켜서 배달비를 아끼는 서비스.
## 서비스 설명
- **프로젝트명**: 모아모아
- **슬로건**: 골목이 모이면, 배달이 열린다
- **한 줄 소개**: 신촌 골목 안 개인 상점(프랜차이즈 제외) 전용 — 관심이 모이면 배달이 열리는 발견형 공동주문 서비스
- **주요 이용자**
    - 연세대·이화여대·서강대 신촌 생활권 대학생
    - 신촌 골목 안 개인 상점 (프랜차이즈·본사 마케팅 지원 매장 제외)
## 팀원 소개
| 역할     | 이름  | 소속      |
| ------ | --- | ------- |
| 기획·디자인 | 이윤서 | 연세대학교   |
| 기획·디자인 | 정우성 | 서강대학교   |
| 프론트엔드  | 김가영 | 이화여자대학교 |
| 백엔드    | 박서준 | 명지대학교   |
| 백엔드    | 박채원 | 이화여자대학교 |
| 백엔드    | 이한재 | 홍익대학교   |

## 기술 스택

| 영역      | 선택                                        |
| --------- | ------------------------------------------- |
| 빌드      | Vite + React 19 + TypeScript                |
| 라우팅    | react-router-dom v7 (`createBrowserRouter`) |
| 서버 상태 | TanStack Query v5 + Axios                   |
| 전역 상태 | Zustand (`persist` 로 인증 유지)            |
| 스타일    | Tailwind CSS v4 (`@tailwindcss/vite`)       |
| 목 데이터 | MSW v2 (백엔드 없이 화면 개발)              |
| 품질      | oxlint + Prettier                           |

## 시작하기

```bash
npm install
cp .env.example .env   # 필요 시 값 수정
npm run dev            # http://localhost:5173
```

기본값(`VITE_ENABLE_MOCK=true`)에서는 **MSW 목 서버**가 `/api` 요청을 가로채
`src/mocks/` 의 샘플 데이터로 응답합니다. 실제 백엔드에 붙일 때는 `.env` 에서
`VITE_ENABLE_MOCK=false` 로 바꾸세요. 그러면 `/api` 요청은 `vite.config.ts` 의
프록시를 통해 `VITE_PROXY_TARGET`(기본 `http://localhost:8080`) 으로 전달됩니다.
배포 시에는 `VITE_API_BASE_URL` 에 절대 URL을 지정하세요.

## 스크립트

| 명령              | 설명                                |
| ----------------- | ----------------------------------- |
| `npm run dev`     | 개발 서버                           |
| `npm run build`   | 타입체크(`tsc -b`) 후 프로덕션 빌드 |
| `npm run preview` | 빌드 결과 미리보기                  |
| `npm run lint`    | oxlint                              |
| `npm run format`  | Prettier 포맷 적용                  |

## 폴더 구조

```
src/
├─ api/           # axios 인스턴스 · 인터셉터 · 에러 정규화
├─ app/           # App 진입점, 라우터 정의
├─ components/
│  ├─ layout/     # RootLayout(프레임), TabLayout(하단탭), BottomNav, *Header, ProtectedRoute
│  └─ ui/         # Button, Spinner, StatusBadge, icons 등 공용 UI
├─ features/      # 도메인 단위 모듈 (api + react-query 훅 + 전용 컴포넌트)
│  ├─ auth/
│  ├─ groupbuy/     # 공구 상세/메뉴/생성 (임시 목록 GroupBuyCard 포함)
│  ├─ order/        # OrderCard, 주문 내역 조회
│  └─ recruitment/  # 홈 화면 공구 카드 (GET /api/v1/recruitments)
├─ hooks/         # 공용 커스텀 훅
├─ lib/           # env, queryClient, 포맷 유틸(formatWon/formatRemaining), cn
├─ mocks/         # MSW 워커 · 핸들러 · 샘플 데이터
├─ pages/         # 라우트에 연결되는 페이지 컴포넌트
├─ stores/        # zustand 스토어
└─ types/         # 공용 도메인 타입
```

- 레이아웃은 모바일 우선. `RootLayout` 이 `max-w-[430px]` 프레임을 잡고,
  각 화면이 자체 상단바(예: `HomeHeader`, `ScreenHeader`)를 렌더링합니다.
- 최상위 탭 화면(`/`, `/orders`, `/my`)은 `TabLayout` 아래에 두어 하단 탭 바
  (`BottomNav`)를 공유합니다. 상세·검색·로그인 등은 탭 바 없이 표시됩니다.
- 색 토큰은 `src/index.css` 의 `@theme` 에 정의 (`brand-*`, `ink`, `ink-soft`,
  `card-border`, `chip` 등) — Figma 시안 색상과 1:1로 맞춰져 있습니다.

### 규칙

- 서버 데이터 접근은 `features/<domain>/api.ts` 에 함수로 정의하고,
  컴포넌트에서는 `features/<domain>/queries.ts` 의 react-query 훅만 사용합니다.
- 쿼리 키는 각 도메인의 `*Keys` 객체로 관리합니다.
- 서버 응답은 공통 봉투 `{ isSuccess, code, message, result }` 형태. axios 응답
  인터셉터가 `isSuccess: false` / HTTP 4xx 를 `ApiError`(`message`, `code`, `status`)
  로 정규화합니다.
- 인증은 세션 쿠키 기반(`withCredentials: true`, 로그인 응답에 토큰 없음).
  로그인 결과(`memberId`/`loginId`/`role`)는 `useAuthStore` 에 저장·persist,
  401 응답 시 초기화됩니다.

### 인증 API (`src/features/auth`)

| 훅                   | 엔드포인트                     | 비고                                                                         |
| -------------------- | ------------------------------ | ---------------------------------------------------------------------------- |
| `useStoreSignup()`   | `POST /members/signup/store`   | `{ storeName, loginId, password }`                                           |
| `useStudentSignup()` | `POST /members/signup/student` | `{ university, nickname, loginId, password }` · `ALLOWED_UNIVERSITIES`       |
| `useLogin()`         | `POST /members/login`          | 성공 시 `useAuthStore` 갱신, `result.redirectPath`(`/store`·`/student`) 반환 |

MSW 목 계정: `student1 / test1234` (STUDENT), `store1 / test1234` (STORE).

## 라우트

| 경로                    | 페이지                                    | 인증 | 상태                |
| ----------------------- | ----------------------------------------- | ---- | ------------------- |
| `/`                     | 홈 — `GET /api/v1/recruitments` 공구 카드 | -    | 시안 기준 구현 완료 |
| `/orders`               | 주문 내역 — 내 주문 목록 + 진행 상태      | -    | 시안 기준 구현 완료 |
| `/orders/:orderId`      | 상세 주문 조회 (결제 화면, 읽기 전용)     | -    | 시안 기준 구현 완료 |
| `/my`                   | 마이페이지 (하단 탭)                      | -    | 스텁 (다음 시안)    |
| `/search`               | 검색                                      | -    | 스텁 (다음 시안)    |
| `/group-buys`           | 공구 목록 · 상태 필터                     | -    | 임시                |
| `/group-buys/:id`       | 가게 소개 + 메뉴 선택 + 단체 주문 확정    | -    | 시안 기준 구현 완료 |
| `/group-buys/:id/order` | 단체 주문 내역 확인 + 결제하기            | -    | 시안 기준 구현 완료 |
| `/group-buys/new`       | 공구 생성                                 | 필요 | 임시                |
| `/login`                | 로그인                                    | -    | 임시                |
| `/store`                | 사장 홈 — 전체 메뉴 + 진행 중인 공동 주문 | -    | 시안 기준 구현 완료 |

> "임시" 화면은 초기 세팅 시 만든 뼈대입니다. 각 화면의 Figma 시안이 나오면
> 시안 기준으로 다시 구현합니다.

## 백엔드 연동 전 확인

API 응답 형태는 `src/features/*/api.ts` 와 `src/types/index.ts` 의 가정에 맞춰
정의되어 있습니다. 실제 스펙 확정 후 해당 파일들을 조정하세요.

## 배포 url
https://team7-frontend-git-main-jasmin0202s-projects.vercel.app/
