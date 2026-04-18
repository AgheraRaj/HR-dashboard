// Role-aware sidebar used by both admin and employee layouts as the single navigation source.
import { useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { BarChart3, CalendarDays, ChevronLeft, FolderKanban, LayoutDashboard, Settings, UserCircle2, Users } from 'lucide-react';
import { selectCurrentRole } from '@/features/auth/authSlice';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const NAV_CONFIG = {
  employee: [
    { to: '/employee', label: 'Profile', icon: UserCircle2 },
    { to: '/employee/attendance', label: 'Attendance', icon: CalendarDays },
    { to: '/employee/leaves', label: 'Leaves', icon: FolderKanban },
  ],
  admin: [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/employees', label: 'Employees', icon: Users },
    { to: '/admin/attendance', label: 'Attendance', icon: CalendarDays },
    { to: '/admin/leaves', label: 'Leave Requests', icon: FolderKanban },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ],
};

const Sidebar = () => {
  const role = useSelector(selectCurrentRole);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const scope = useRef(null);
  const links = NAV_CONFIG[role] ?? [];

  useGSAP(
    () => {
      gsap.to(scope.current, {
        width: isCollapsed ? 96 : 272,
        duration: 0.35,
        ease: 'power2.out',
      });
    },
    { dependencies: [isCollapsed], scope },
  );

  return (
    <aside ref={scope} className="hidden min-h-screen flex-col border-r bg-white/90 px-4 py-6 backdrop-blur xl:flex">
      <div className="mb-8 flex items-center justify-between gap-3 px-2">
        <div className={cn('overflow-hidden transition', isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100')}>
          <p className="font-display text-lg font-bold text-slate-950">WorkSphere HR</p>
          <p className="text-xs uppercase tracking-[0.24em] text-muted">Enterprise Console</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setIsCollapsed((value) => !value)}>
          <ChevronLeft className={cn('h-4 w-4 transition', isCollapsed && 'rotate-180')} />
        </Button>
      </div>
      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/employee' || to === '/admin'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            {!isCollapsed ? <span>{label}</span> : null}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto rounded-3xl bg-hero-grid p-4">
        {!isCollapsed ? (
          <>
            <p className="text-sm font-semibold text-primary">Realtime workforce view</p>
            <p className="mt-1 text-xs text-muted">Everything updates from the in-session Redux state.</p>
          </>
        ) : (
          <BarChart3 className="h-6 w-6 text-primary" />
        )}
      </div>
    </aside>
  );
};

export { NAV_CONFIG };
export default Sidebar;
