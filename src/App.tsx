import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuthContext } from './contexts/AuthContext';
import { Layout } from './components/layout/Layout';
import { FullPageLoader } from './components/common/LoadingSpinner';

const HomePage = lazy(() => import('./pages/HomePage'));
const WritePage = lazy(() => import('./pages/WritePage'));
const PostPage = lazy(() => import('./pages/PostPage'));
const ActivityPage = lazy(() => import('./pages/ActivityPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuthContext();
  if (loading) return <FullPageLoader />;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

const AppRoutes = () => {
  const { loading } = useAuthContext();
  if (loading) return <FullPageLoader />;

  return (
    <Suspense fallback={<FullPageLoader />}>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <HomePage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/write"
          element={
            <ProtectedRoute>
              <Layout>
                <WritePage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/write/:postId"
          element={
            <ProtectedRoute>
              <Layout>
                <WritePage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/post/:postId"
          element={
            <ProtectedRoute>
              <Layout>
                <PostPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/activity"
          element={
            <ProtectedRoute>
              <Layout>
                <ActivityPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
