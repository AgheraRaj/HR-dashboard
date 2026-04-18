// Department and role tag used across employee tables, headers, and modal summaries.
import { getDepartmentColor } from '@/utils/getDepartmentColor';
import { cn } from '@/lib/utils';

const Tag = ({ label, className }) => (
  <span className={cn('inline-flex rounded-full border px-3 py-1 text-xs font-semibold', getDepartmentColor(label), className)}>
    {label}
  </span>
);

export default Tag;
