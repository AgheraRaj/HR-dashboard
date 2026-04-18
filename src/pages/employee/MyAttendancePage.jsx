// Employee attendance page showing the personal monthly calendar and summary totals.
import { useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { selectCurrentUser } from '@/features/auth/authSlice';
import { getAttendanceByEmployee } from '@/features/attendance/attendanceSelectors';
import { useAttendanceStats } from '@/hooks/useAttendanceStats';
import AttendanceCalendar from '@/components/shared/AttendanceCalendar';
import StatRow from '@/components/shared/StatRow';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

const MyAttendancePage = () => {
  const currentUser = useSelector(selectCurrentUser);
  const attendance = useSelector((state) => getAttendanceByEmployee(state, currentUser.id));
  const [cursor, setCursor] = useState({ month: 3, year: 2024 });
  const scope = useRef(null);
  const monthRecords = useMemo(
    () =>
      attendance.filter((record) => {
        const date = new Date(record.date);
        return date.getMonth() === cursor.month && date.getFullYear() === cursor.year;
      }),
    [attendance, cursor.month, cursor.year],
  );
  const stats = useAttendanceStats(monthRecords);

  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 16, duration: 0.45, ease: 'power2.out' });
  }, { scope });

  const shiftMonth = (direction) =>
    setCursor((current) => {
      const nextDate = new Date(current.year, current.month + direction, 1);
      return { month: nextDate.getMonth(), year: nextDate.getFullYear() };
    });

  return (
    <div ref={scope} className="space-y-6">
      <PageHeader
        title="My Attendance"
        subtitle="Monthly attendance detail with recorded statuses across working and non-working days."
        action={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => shiftMonth(-1)}><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="secondary" onClick={() => shiftMonth(1)}><ChevronRight className="h-4 w-4" /></Button>
          </div>
        }
      />
      <StatRow
        items={[
          { label: 'Present', value: stats.present },
          { label: 'Absent', value: stats.absent },
          { label: 'Leave', value: stats.leave },
          { label: 'Holidays', value: stats.holiday },
        ]}
      />
      <AttendanceCalendar records={monthRecords} month={cursor.month} year={cursor.year} />
    </div>
  );
};

export default MyAttendancePage;
