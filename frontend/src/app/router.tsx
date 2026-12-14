import { createBrowserRouter } from 'react-router'
import { AppLayout } from './layouts/AppLayout/AppLayout'
import { AuthLayout } from './layouts/AuthLayout'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import NotFoundPage from '../pages/NotFoundPage'
import TopicPage from '../pages/TopicPage'
import StyleguidePage from '../pages/StyleguidePage'

export const router = createBrowserRouter([
  { path: '/styleguide', element: <StyleguidePage /> },
  {
    element: <AuthLayout />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'courses/:courseId/topics/:topicId', element: <TopicPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
