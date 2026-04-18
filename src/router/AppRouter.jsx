// Defines all application routes and wraps protected areas with the correct role guard.
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AdminLayout from '@/components/layout/AdminLayout';
import EmployeeLayout from '@/components/layout/EmployeeLayout';
import ProtectedRoute from '@/components/layout/ProtectedRoute';
import { selectCurrentRole, selectIsAuthenticated } from '@/features/auth/authSlice';
import LoginPage from '@/pages/LoginPage';
import EmployeeProfilePage from '@/pages/employee/EmployeeProfilePage';
import MyAttendancePage from '@/pages/employee/MyAttendancePage';
import MyLeavesPage from '@/pages/employee/MyLeavesPage';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import EmployeesPage from '@/pages/admin/EmployeesPage';
import AttendancePage from '@/pages/admin/AttendancePage';
import LeaveRequestsPage from '@/pages/admin/LeaveRequestsPage';
import SettingsPage from '@/pages/admin/SettingsPage';

const HomeRedirect = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const role = useSelector(selectCurrentRole);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={role === 'admin' ? '/admin' : '/employee'} replace />;
};

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute allowedRole="employee" />}>
        <Route element={<EmployeeLayout />}>
          <Route path="/employee" element={<EmployeeProfilePage />} />
          <Route path="/employee/attendance" element={<MyAttendancePage />} />
          <Route path="/employee/leaves" element={<MyLeavesPage />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/employees" element={<EmployeesPage />} />
          <Route path="/admin/attendance" element={<AttendancePage />} />
          <Route path="/admin/leaves" element={<LeaveRequestsPage />} />
          <Route path="/admin/settings" element={<SettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
