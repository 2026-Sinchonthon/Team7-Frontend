import { Outlet } from 'react-router-dom'

/** 모바일 앱 프레임. 데스크톱에서는 가운데 정렬된 좁은 폭으로 보여줍니다. */
export function RootLayout() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-white shadow-sm">
      <Outlet />
    </div>
  )
}
