import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { Toaster } from 'react-hot-toast';
import { Spinner } from './components/Spinner';
import { PrivateRoute } from './components/PrivateRoute';

// Auth pages
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Unauthorized } from './pages/Unauthorized';
import { NotFound } from './pages/NotFound';

// Student pages
import { StudentDashboard } from './pages/student/Dashboard';
import { DriveDetails } from './pages/student/DriveDetails';
import { StudentDrives } from './pages/student/Drives';
import { StudentApplications } from './pages/student/Applications';
import { StudentProfile } from './pages/student/Profile';
import { StudentNotifications } from './pages/student/Notifications';

// Admin pages
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminDrives } from './pages/admin/Drives';
import { AdminAnalytics } from './pages/admin/Analytics';

const AppRoutes = () => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <Spinner />
      </div>
    );
  }

  return (
    <Routes>
      {/* Auth Routes */}
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/student'} replace /> : <Login />}
      />
      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/student'} replace /> : <Register />}
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <PrivateRoute roles={['admin']}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/drives"
        element={
          <PrivateRoute roles={['admin']}>
            <AdminDrives />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <PrivateRoute roles={['admin']}>
            <AdminAnalytics />
          </PrivateRoute>
        }
      />

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <PrivateRoute roles={['student']}>
            <StudentDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/student/drives"
        element={
          <PrivateRoute roles={['student']}>
            <StudentDrives />
          </PrivateRoute>
        }
      />
      <Route
        path="/student/drives/:id"
        element={
          <PrivateRoute roles={['student']}>
            <DriveDetails />
          </PrivateRoute>
        }
      />
      <Route
        path="/student/applications"
        element={
          <PrivateRoute roles={['student']}>
            <StudentApplications />
          </PrivateRoute>
        }
      />
      <Route
        path="/student/profile"
        element={
          <PrivateRoute roles={['student']}>
            <StudentProfile />
          </PrivateRoute>
        }
      />
      <Route
        path="/student/notifications"
        element={
          <PrivateRoute roles={['student']}>
            <StudentNotifications />
          </PrivateRoute>
        }
      />

      {/* Error Routes */}
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Catch all */}
      <Route path="/" element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/student'} replace /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SocketProvider>
          <Toaster position="top-right" />
          <AppRoutes />
        </SocketProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
