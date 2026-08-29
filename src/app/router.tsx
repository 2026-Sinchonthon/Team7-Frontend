import { createBrowserRouter } from 'react-router-dom'

import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { RootLayout } from '@/components/layout/RootLayout'
import { TabLayout } from '@/components/layout/TabLayout'
import { CreateGroupBuyPage } from '@/pages/CreateGroupBuyPage'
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

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      // 하단 탭 바가 있는 최상위 화면
      {
        element: <TabLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'orders/:orderId', element: <OrderDetailPage /> },
          { path: 'my', element: <MyPage /> },
        ],
      },
      // 탭 바 없는 화면
      { path: 'login', element: <LoginPage /> },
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
