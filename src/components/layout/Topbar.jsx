// Top bar used by both layouts to show the active user context and logout action.
import { useDispatch, useSelector } from 'react-redux';
import { LogOut, ShieldCheck, UserCircle2 } from 'lucide-react';
import { logout, selectCurrentUser } from '@/features/auth/authSlice';
import Avatar from '@/components/ui/Avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Button from '@/components/ui/Button';

const Topbar = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);

  return (
    <header className="flex flex-col gap-4 rounded-3xl border bg-white/85 px-5 py-4 shadow-panel backdrop-blur md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-muted">Attendance and HR Command Center</p>
        <h2 className="font-display text-2xl font-bold text-slate-950">Welcome back, {currentUser?.name}</h2>
      </div>
      <div className="flex items-center gap-3 self-start md:self-auto">
        <span className="inline-flex rounded-full border border-border bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
          {currentUser?.role}
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 rounded-2xl border bg-white px-3 py-2 shadow-sm">
              <Avatar name={currentUser?.name ?? 'User'} department={currentUser?.role === 'admin' ? 'HR' : 'Engineering'} className="h-10 w-10" />
              <div className="text-left">
                <p className="text-sm font-semibold text-slate-900">{currentUser?.name}</p>
                <p className="text-xs text-muted capitalize">{currentUser?.role}</p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <ShieldCheck className="mr-2 h-4 w-4" />
              Secure session
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => dispatch(logout())}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="secondary" className="md:hidden" onClick={() => dispatch(logout())}>
          <UserCircle2 className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
};

export default Topbar;
