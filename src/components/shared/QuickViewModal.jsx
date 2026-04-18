// Employee quick view modal used from the admin employee directory table.
import { useSelector } from 'react-redux';
import { CalendarDays, Mail, BriefcaseBusiness } from 'lucide-react';
import { getAttendanceByEmployee } from '@/features/attendance/attendanceSelectors';
import { getLeavesByEmployee } from '@/features/leaves/leavesSelectors';
import { useAttendanceStats } from '@/hooks/useAttendanceStats';
import { useLeaveBalance } from '@/hooks/useLeaveBalance';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Tag from '@/components/ui/Tag';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatDate } from '@/utils/formatDate';

const MetricBlock = ({ label, value }) => (
  <div className="rounded-2xl border bg-slate-50 p-4">
    <p className="text-xs uppercase tracking-[0.18em] text-muted">{label}</p>
    <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
  </div>
);

const QuickViewModal = ({ employee, isOpen, onClose }) => {
  const attendance = useSelector((state) => (employee ? getAttendanceByEmployee(state, employee.id) : []));
  const leaves = useSelector((state) => (employee ? getLeavesByEmployee(state, employee.id) : []));
  const attendanceStats = useAttendanceStats(attendance.filter((record) => new Date(record.date).getMonth() === 3));
  const leaveBalance = useLeaveBalance(leaves);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        {employee ? (
          <>
            <DialogHeader>
              <DialogTitle>Employee Quick View</DialogTitle>
              <DialogDescription>Operational snapshot for the selected employee.</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={employee.name} department={employee.department} avatar={employee.avatar} className="h-16 w-16 text-lg" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-950">{employee.name}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Tag label={employee.department} />
                      <Badge status={employee.status} />
                    </div>
                  </div>
                </div>
                <div className="grid gap-2 text-sm text-slate-600">
                  <span className="flex items-center gap-2"><BriefcaseBusiness className="h-4 w-4 text-primary" />{employee.role}</span>
                  <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" />{employee.email}</span>
                  <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" />Joined {formatDate(employee.joiningDate)}</span>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-4">
                <MetricBlock label="Present" value={attendanceStats.present} />
                <MetricBlock label="Absent" value={attendanceStats.absent} />
                <MetricBlock label="On Leave" value={attendanceStats.leave} />
                <MetricBlock label="Leave Balance" value={leaveBalance.remaining} />
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};

export default QuickViewModal;
