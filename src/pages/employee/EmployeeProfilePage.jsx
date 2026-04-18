// Employee profile overview page showing personal summary, attendance, and leave balance.
import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { CalendarCheck2, CalendarRange, TimerReset, UserCircle2 } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { selectCurrentUser } from '@/features/auth/authSlice';
import { getEmployeeById } from '@/features/employees/employeesSelectors';
import { getAttendanceByEmployee } from '@/features/attendance/attendanceSelectors';
import { getLeavesByEmployee } from '@/features/leaves/leavesSelectors';
import { useAttendanceStats } from '@/hooks/useAttendanceStats';
import { useLeaveBalance } from '@/hooks/useLeaveBalance';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import Tag from '@/components/ui/Tag';
import ChartCard from '@/components/shared/ChartCard';
import StatRow from '@/components/shared/StatRow';
import { formatDate } from '@/utils/formatDate';

const EmployeeProfilePage = () => {
  const currentUser = useSelector(selectCurrentUser);
  const employee = useSelector((state) => getEmployeeById(state, currentUser.id));
  const attendance = useSelector((state) => getAttendanceByEmployee(state, currentUser.id));
  const leaves = useSelector((state) => getLeavesByEmployee(state, currentUser.id));
  const attendanceStats = useAttendanceStats(attendance.filter((record) => new Date(record.date).getMonth() === 3));
  const leaveBalance = useLeaveBalance(leaves);
  const scope = useRef(null);

  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 16, duration: 0.45, ease: 'power2.out' });
  }, { scope });

  return (
    <div ref={scope} className="space-y-6">
      <PageHeader
        title="My Workspace"
        subtitle="Personal attendance posture, leave balance, and profile context."
        action={<Link to="/employee/leaves"><Button>Raise Leave Request</Button></Link>}
      />
      <section className="panel grid gap-6 p-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="flex items-start gap-4">
          <Avatar name={employee.name} department={employee.department} className="h-20 w-20 text-xl" />
          <div className="space-y-3">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-950">{employee.name}</h2>
              <p className="text-sm text-muted">{employee.email}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Tag label={employee.department} />
              <Badge status={employee.status} />
            </div>
            <div className="grid gap-1 text-sm text-slate-700">
              <p>{employee.role}</p>
              <p>Joined {formatDate(employee.joiningDate)}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">Pending requests</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{leaves.filter((request) => request.status === 'Pending').length}</p>
          </div>
          <div className="rounded-3xl border bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">Leave balance</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{leaveBalance.remaining} days</p>
          </div>
        </div>
      </section>
      <StatRow
        items={[
          { label: 'Present Days', value: attendanceStats.present, icon: CalendarCheck2, trend: { direction: 'up', text: 'Steady this month' } },
          { label: 'Absences', value: attendanceStats.absent, icon: TimerReset, trend: { direction: 'down', text: 'Lower than last month' } },
          { label: 'Leave Days', value: attendanceStats.leave, icon: CalendarRange, trend: { direction: 'up', text: 'Approved leaves tracked' } },
          { label: 'Profile Health', value: '98%', icon: UserCircle2, trend: { direction: 'up', text: 'Documents complete' } },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Quick Actions" subtitle="Jump directly into your highest-frequency tasks.">
          <div className="grid gap-4 md:grid-cols-2">
            <Link to="/employee/attendance" className="rounded-3xl border bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <p className="font-semibold text-slate-950">Review attendance</p>
              <p className="mt-2 text-sm text-muted">Open the monthly calendar and personal status trend.</p>
            </Link>
            <Link to="/employee/leaves" className="rounded-3xl border bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <p className="font-semibold text-slate-950">Track leave history</p>
              <p className="mt-2 text-sm text-muted">See request outcomes and create a new leave request.</p>
            </Link>
          </div>
        </ChartCard>
        <ChartCard title="Recent Leave Activity" subtitle="Latest requests in your history.">
          <div className="space-y-3">
            {leaves.slice(0, 4).map((leave) => (
              <div key={leave.id} className="flex items-center justify-between rounded-2xl border bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-medium text-slate-900">{leave.type}</p>
                  <p className="text-xs text-muted">{formatDate(leave.fromDate)} to {formatDate(leave.toDate)}</p>
                </div>
                <Badge status={leave.status} />
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
};

export default EmployeeProfilePage;
