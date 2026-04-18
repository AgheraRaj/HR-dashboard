// Employee avatar with initials fallback used in topbars, tables, cards, and quick views.
import { getDepartmentColor } from '@/utils/getDepartmentColor';
import { cn } from '@/lib/utils';

const getInitials = (name) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const Avatar = ({ name, avatar, department, className }) => (
  <div
    className={cn(
      'flex h-11 w-11 items-center justify-center rounded-2xl border-2 bg-white text-sm font-bold text-slate-800',
      getDepartmentColor(department),
      className,
    )}
  >
    {avatar ? <img src={avatar} alt={name} className="h-full w-full rounded-2xl object-cover" /> : getInitials(name)}
  </div>
);

export default Avatar;
