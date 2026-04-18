// Monthly attendance calendar used by employee and admin attendance views.
import { useMemo, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { formatDate } from '@/utils/formatDate';
import Badge from '@/components/ui/Badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const AttendanceCalendar = ({ records, month, year }) => {
  const scope = useRef(null);
  const recordsByDay = useMemo(
    () =>
      records.reduce((map, record) => {
        map[new Date(record.date).getDate()] = record;
        return map;
      }, {}),
    [records],
  );

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = Array.from({ length: firstDay }, (_, index) => ({ id: `pad-${index}`, isPad: true }));

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day);
      cells.push({
        id: `day-${day}`,
        day,
        record: recordsByDay[day],
        isWeekend: date.getDay() === 0 || date.getDay() === 6,
      });
    }

    return cells;
  }, [month, recordsByDay, year]);

  useGSAP(
    () => {
      gsap.from('[data-calendar-day]', {
        opacity: 0,
        y: 12,
        duration: 0.35,
        stagger: 0.02,
        ease: 'power2.out',
      });
    },
    { dependencies: [month, year], scope },
  );

  return (
    <TooltipProvider delayDuration={100}>
      <div className="panel overflow-hidden p-4" ref={scope}>
        <div className="mb-4 grid grid-cols-7 gap-3">
          {WEEK_DAYS.map((day) => (
            <div key={day} className="px-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-3">
          {calendarDays.map((cell) =>
            cell.isPad ? (
              <div key={cell.id} className="h-24 rounded-2xl border border-dashed border-border/70 bg-transparent" />
            ) : (
              <Tooltip key={cell.id}>
                <TooltipTrigger asChild>
                  <div
                    data-calendar-day
                    className={cn(
                      'flex h-24 flex-col justify-between rounded-2xl border p-3 transition hover:-translate-y-0.5 hover:shadow-md',
                      cell.isWeekend ? 'bg-slate-50' : 'bg-white',
                    )}
                  >
                    <span className="text-sm font-semibold text-slate-900">{cell.day}</span>
                    {cell.record ? <Badge status={cell.record.status} className="w-fit" /> : <span className="text-xs text-muted">No record</span>}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  {cell.record ? `${cell.record.status} • ${formatDate(cell.record.date)}` : 'No attendance record'}
                </TooltipContent>
              </Tooltip>
            ),
          )}
        </div>
      </div>
    </TooltipProvider>
  );
};

export default AttendanceCalendar;
