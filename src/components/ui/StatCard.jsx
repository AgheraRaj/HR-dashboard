// Reusable metric card used by stat rows on the admin dashboard and employee profile.
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const trendIcons = {
  up: ArrowUpRight,
  down: ArrowDownRight,
};

const trendColors = {
  up: 'text-emerald-600',
  down: 'text-rose-600',
};

const StatCard = ({ label, value, icon: Icon, trend, className }) => {
  const TrendIcon = trend ? trendIcons[trend.direction] : null;

  return (
    <div className={cn('panel flex flex-col gap-4 p-5', className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-muted">{label}</span>
        {Icon ? (
          <span className="rounded-2xl bg-primary/10 p-3 text-primary">
            <Icon className="h-5 w-5" />
          </span>
        ) : null}
      </div>
      <div className="space-y-2">
        <p className="font-display text-3xl font-bold text-slate-950">{value}</p>
        {trend ? (
          <div className={cn('flex items-center gap-1 text-xs font-semibold', trendColors[trend.direction])}>
            {TrendIcon ? <TrendIcon className="h-4 w-4" /> : null}
            <span>{trend.text}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default StatCard;
