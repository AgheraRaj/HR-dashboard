// Leave request card used by employee leave history and admin approval queues.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CalendarRange } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatDate } from '@/utils/formatDate';

const LeaveRequestCard = ({ leaveRequest, employeeName, onApprove, onReject, pulseKey }) => {
  const scope = useRef(null);

  useGSAP(
    () => {
      if (pulseKey) {
        gsap.fromTo(scope.current, { scale: 1 }, { scale: 1.03, duration: 0.18, yoyo: true, repeat: 1 });
      }
    },
    { dependencies: [pulseKey], scope },
  );

  return (
    <article ref={scope} className="panel flex flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-950">{employeeName ?? 'My leave request'}</p>
          <p className="mt-1 text-xs text-muted">{leaveRequest.type}</p>
        </div>
        <Badge status={leaveRequest.status} />
      </div>
      <div className="flex items-center gap-2 text-sm text-slate-700">
        <CalendarRange className="h-4 w-4 text-primary" />
        <span>
          {formatDate(leaveRequest.fromDate)} to {formatDate(leaveRequest.toDate)}
        </span>
      </div>
      <p className="text-sm text-muted">{leaveRequest.reason}</p>
      {(onApprove || onReject) && leaveRequest.status === 'Pending' ? (
        <div className="flex gap-3">
          {onApprove ? <Button onClick={() => onApprove(leaveRequest.id)}>Approve</Button> : null}
          {onReject ? <Button variant="secondary" onClick={() => onReject(leaveRequest.id)}>Reject</Button> : null}
        </div>
      ) : null}
    </article>
  );
};

export default LeaveRequestCard;
