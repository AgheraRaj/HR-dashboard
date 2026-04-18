// Status badge used by attendance, leave, and employee status presentations.
import { getStatusColor } from '@/utils/getStatusColor';
import { cn } from '@/lib/utils';

const Badge = ({ status, className }) => (
  <span className={cn('inline-flex rounded-full border px-3 py-1 text-xs font-semibold', getStatusColor(status), className)}>
    {status}
  </span>
);

export default Badge;
