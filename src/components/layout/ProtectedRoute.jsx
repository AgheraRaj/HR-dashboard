// Route guard that redirects unauthenticated users and prevents cross-role access.
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { selectCurrentRole, selectIsAuthenticated } from '@/features/auth/authSlice';

const ProtectedRoute = ({ allowedRole }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const currentRole = useSelector(selectCurrentRole);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (currentRole !== allowedRole) {
    return <Navigate to={currentRole === 'admin' ? '/admin' : '/employee'} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
