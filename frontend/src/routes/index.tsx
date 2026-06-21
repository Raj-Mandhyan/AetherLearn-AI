import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from '@/layouts/AppLayout';
import { AuthLayout, PublicLayout } from '@/layouts/AuthLayout';
import { ProtectedRoute, GuestRoute, OnboardingRoute } from '@/routes/ProtectedRoute';

const LandingPage = lazy(() => import('@/pages/LandingPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const SignupPage = lazy(() => import('@/pages/SignupPage'));
const OnboardingPage = lazy(() => import('@/pages/OnboardingPage'));
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const CreateLessonPage = lazy(() => import('@/pages/CreateLessonPage'));
const GenerationProgressPage = lazy(() => import('@/pages/GenerationProgressPage'));
const LessonViewerPage = lazy(() => import('@/pages/LessonViewerPage'));
const QuizPage = lazy(() => import('@/pages/QuizPage'));
const TeacherModePage = lazy(() => import('@/pages/TeacherModePage'));
const HistoryPage = lazy(() => import('@/pages/HistoryPage'));
const ExportCenterPage = lazy(() => import('@/pages/ExportCenterPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}

function SuspenseWrap({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <SuspenseWrap><LandingPage /></SuspenseWrap> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <SuspenseWrap><GuestRoute><LoginPage /></GuestRoute></SuspenseWrap> },
      { path: '/signup', element: <SuspenseWrap><GuestRoute><SignupPage /></GuestRoute></SuspenseWrap> },
    ],
  },
  {
    path: '/onboarding',
    element: <SuspenseWrap><OnboardingRoute><OnboardingPage /></OnboardingRoute></SuspenseWrap>,
  },
  {
    element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
    children: [
      { path: '/dashboard', element: <SuspenseWrap><DashboardPage /></SuspenseWrap> },
      { path: '/create', element: <SuspenseWrap><CreateLessonPage /></SuspenseWrap> },
      { path: '/generate/:id', element: <SuspenseWrap><GenerationProgressPage /></SuspenseWrap> },
      { path: '/lesson/:id', element: <SuspenseWrap><LessonViewerPage /></SuspenseWrap> },
      { path: '/quiz/:lessonId', element: <SuspenseWrap><QuizPage /></SuspenseWrap> },
      { path: '/teacher', element: <SuspenseWrap><TeacherModePage /></SuspenseWrap> },
      { path: '/teacher/:id', element: <SuspenseWrap><TeacherModePage /></SuspenseWrap> },
      { path: '/history', element: <SuspenseWrap><HistoryPage /></SuspenseWrap> },
      { path: '/export', element: <SuspenseWrap><ExportCenterPage /></SuspenseWrap> },
      { path: '/profile', element: <SuspenseWrap><ProfilePage /></SuspenseWrap> },
      { path: '/settings', element: <SuspenseWrap><SettingsPage /></SuspenseWrap> },
    ],
  },
  { path: '*', element: <SuspenseWrap><NotFoundPage /></SuspenseWrap> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
