import { createBrowserRouter } from 'react-router-dom'

import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { RootLayout } from '@/components/layout/RootLayout'
import { StoreTabLayout } from '@/components/layout/StoreTabLayout'
import { TabLayout } from '@/components/layout/TabLayout'
import { CreateGroupBuyPage } from '@/pages/CreateGroupBuyPage'
import { CreateRecruitmentPage } from '@/pages/CreateRecruitmentPage'
import { GroupBuyDetailPage } from '@/pages/GroupBuyDetailPage'
import { GroupBuyListPage } from '@/pages/GroupBuyListPage'
import { GroupBuyOrderPage } from '@/pages/GroupBuyOrderPage'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { MyPage } from '@/pages/MyPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { OrderDetailPage } from '@/pages/OrderDetailPage'
import { OrdersPage } from '@/pages/OrdersPage'
import { SearchPage } from '@/pages/SearchPage'
import { SignupTypePage } from '@/pages/SignupTypePage'
import { StoreHomePage } from '@/pages/StoreHomePage'
import { StoreSignupPage } from '@/pages/StoreSignupPage'
import { StudentSignupPage } from '@/pages/StudentSignupPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      // 하단 탭 바가 있는 최상위 화면
      {
        element: <TabLayout />,
        children: [
          { index: true, element: <HomePage /> },
          // 학생 로그인 후 진입 URL (redirectPath: '/student') → 메인 화면
          { path: 'student', element: <HomePage /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'orders/:orderId', element: <OrderDetailPage /> },
          { path: 'my', element: <MyPage /> },
        ],
      },
      // 사장 로그인 후 진입 URL (redirectPath: '/store') — 사장용 하단 탭 바
      {
        element: <StoreTabLayout />,
        children: [{ path: 'store', element: <StoreHomePage /> }],
      },
      // 탭 바 없는 화면
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupTypePage /> },
      { path: 'signup/student', element: <StudentSignupPage /> },
      { path: 'signup/store', element: <StoreSignupPage /> },
      {
        path: 'store/recruitments/new',
        element: (
          <ProtectedRoute>
            <CreateRecruitmentPage />
          </ProtectedRoute>
        ),
      },
      { path: 'search', element: <SearchPage /> },
      { path: 'group-buys', element: <GroupBuyListPage /> },
      { path: 'group-buys/:id', element: <GroupBuyDetailPage /> },
      { path: 'group-buys/:id/order', element: <GroupBuyOrderPage /> },
      {
        path: 'group-buys/new',
        element: (
          <ProtectedRoute>
            <CreateGroupBuyPage />
          </ProtectedRoute>
        ),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
