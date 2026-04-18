// Admin application shell that wraps protected HR management pages.
import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';

const AdminLayout = () => (
  <div className="min-h-screen xl:grid xl:grid-cols-[auto,1fr]">
    <Sidebar />
    <div className="min-w-0 p-4 md:p-6">
      <Topbar />
      <main className="page-shell mt-6">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AdminLayout;
