// Attendance summary row renderer used in Ant Design attendance list views.
import { Space } from 'antd';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/utils/formatDate';

const AttendanceSummaryRow = ({ record, employeeName }) => (
  <Space direction="vertical" size={0}>
    <span className="font-medium text-slate-900">{employeeName}</span>
    <span className="text-xs text-muted">
      {formatDate(record.date)} • {record.checkIn ?? 'No check-in'} to {record.checkOut ?? 'No check-out'}
    </span>
    <Badge status={record.status} className="w-fit" />
  </Space>
);

export default AttendanceSummaryRow;
