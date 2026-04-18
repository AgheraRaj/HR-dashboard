// Admin dashboard page showing workforce metrics, analytics snapshots, and recent activity.
import { useMemo, useRef } from 'react';
import { useSelector } from 'react-redux';
import { Activity, CalendarCheck2, CircleUserRound, FileClock } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { departments } from '@/constants/departments';
import { getAttendanceByMonth, getPresentTodayCount } from '@/features/attendance/attendanceSelectors';
import { getActiveEmployees, getEmployees } from '@/features/employees/employeesSelectors';
import { getLeaveRequests, getPendingLeaves } from '@/features/leaves/leavesSelectors';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import ChartCard from '@/components/shared/ChartCard';
import StatRow from '@/components/shared/StatRow';

const AdminDashboardPage = () => {
  const employees = useSelector(getEmployees);
  const activeEmployees = useSelector(getActiveEmployees);
  const attendanceRecords = useSelector((state) => getAttendanceByMonth(state, 3, 2024));
  const presentToday = useSelector((state) => getPresentTodayCount(state, '2024-04-17'));
  const leaveRequests = useSelector(getLeaveRequests);
  const pendingLeaves = useSelector(getPendingLeaves);
  const scope = useRef(null);

  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 16, duration: 0.45, ease: 'power2.out' });
  }, { scope });

  const attendanceRate = useMemo(() => {
    const presentCount = attendanceRecords.filter((record) => record.status === 'Present').length;
    return `${Math.round((presentCount / Math.max(attendanceRecords.length, 1)) * 100)}%`;
  }, [attendanceRecords]);

  const departmentCounts = departments.map((department) => ({
    department,
    count: employees.filter((employee) => employee.department === department).length,
  }));

  return (
    <div ref={scope} className="space-y-6">
      <PageHeader title="HR Command Center" subtitle="Workforce posture, attendance movement, and leave operations at a glance." />
      <StatRow
        items={[
          { label: 'Active Employees', value: activeEmployees.length, icon: CircleUserRound, trend: { direction: 'up', text: 'Headcount stable' } },
          { label: 'Present Today', value: presentToday, icon: CalendarCheck2, trend: { direction: 'up', text: 'Daily turnout strong' } },
          { label: 'Attendance Rate', value: attendanceRate, icon: Activity, trend: { direction: 'up', text: 'Month-to-date' } },
          { label: 'Pending Leaves', value: pendingLeaves.length, icon: FileClock, trend: { direction: 'down', text: 'Awaiting review' } },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-[1.15fr,0.85fr]">
        <ChartCard title="Department Distribution" subtitle="Headcount by functional group.">
          <div className="space-y-4">
            {departmentCounts.map((item) => (
              <div key={item.department} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">{item.department}</span>
                  <span className="text-muted">{item.count}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100">
                  <div className="h-3 rounded-full bg-primary" style={{ width: `${(item.count / employees.length) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
        <ChartCard title="Recent Leave Activity" subtitle="Latest requests entering or leaving the queue.">
          <div className="space-y-3">
            {leaveRequests.slice(0, 6).map((request) => (
              <div key={request.id} className="flex items-center justify-between rounded-2xl border bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-medium text-slate-900">{employees.find((employee) => employee.id === request.employeeId)?.name}</p>
                  <p className="text-xs text-muted">{request.type}</p>
                </div>
                <Badge status={request.status} />
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
