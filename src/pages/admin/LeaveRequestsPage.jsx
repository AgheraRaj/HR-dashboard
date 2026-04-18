// Admin leave management page showing approval queue cards and the master request table.
import { useMemo, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { useDispatch, useSelector } from 'react-redux';
import { ListTodo } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { leaveStatuses } from '@/constants/leaveStatuses';
import { getEmployees } from '@/features/employees/employeesSelectors';
import { getLeaveRequests } from '@/features/leaves/leavesSelectors';
import { approveLeave, rejectLeave } from '@/features/leaves/leavesSlice';
import EmptyState from '@/components/ui/EmptyState';
import PageHeader from '@/components/ui/PageHeader';
import FilterBar from '@/components/shared/FilterBar';
import LeaveRequestCard from '@/components/shared/LeaveRequestCard';
import LeaveRequestTable from '@/components/shared/LeaveRequestTable';

const filters = [
  { type: 'search', key: 'search', label: 'Search reason' },
  { type: 'select', key: 'status', label: 'Status', options: leaveStatuses.map((status) => ({ label: status, value: status })) },
];

const LeaveRequestsPage = () => {
  const dispatch = useDispatch();
  const employees = useSelector(getEmployees);
  const requests = useSelector(getLeaveRequests);
  const [filterValues, setFilterValues] = useState({ search: '', status: 'all' });
  const [pulseKey, setPulseKey] = useState('');
  const scope = useRef(null);

  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 16, duration: 0.45, ease: 'power2.out' });
    gsap.from('[data-admin-leave-card]', { opacity: 0, y: 12, duration: 0.3, stagger: 0.08, ease: 'power2.out' });
  }, { scope });

  const employeeMap = useMemo(() => Object.fromEntries(employees.map((employee) => [employee.id, employee])), [employees]);
  const filteredRequests = useMemo(
    () =>
      requests.filter((request) => {
        const employeeName = employeeMap[request.employeeId]?.name ?? '';
        const matchesSearch =
          request.reason.toLowerCase().includes(filterValues.search.toLowerCase()) ||
          employeeName.toLowerCase().includes(filterValues.search.toLowerCase());
        const matchesStatus = filterValues.status === 'all' || request.status === filterValues.status;
        return matchesSearch && matchesStatus;
      }),
    [employeeMap, filterValues.search, filterValues.status, requests],
  );

  const handleApprove = (id) => {
    dispatch(approveLeave({ id, resolvedOn: dayjs().format('YYYY-MM-DD') }));
    setPulseKey(`approve-${id}-${Date.now()}`);
  };

  const handleReject = (id) => {
    dispatch(rejectLeave({ id, resolvedOn: dayjs().format('YYYY-MM-DD') }));
    setPulseKey(`reject-${id}-${Date.now()}`);
  };

  return (
    <div ref={scope} className="space-y-6">
      <PageHeader title="Leave Requests" subtitle="Resolve the approval queue and monitor overall leave activity." />
      <FilterBar filters={filters} values={filterValues} onChange={(key, value) => setFilterValues((current) => ({ ...current, [key]: value }))} />
      {filteredRequests.length ? (
        <>
          <div className="grid gap-4 xl:grid-cols-3">
            {filteredRequests.slice(0, 3).map((request) => (
              <div key={request.id} data-admin-leave-card>
                <LeaveRequestCard
                  leaveRequest={request}
                  employeeName={employeeMap[request.employeeId]?.name}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  pulseKey={pulseKey.includes(request.id) ? pulseKey : ''}
                />
              </div>
            ))}
          </div>
          <div className="panel overflow-hidden p-4">
            <LeaveRequestTable data={filteredRequests} employeesById={employeeMap} onApprove={handleApprove} onReject={handleReject} />
          </div>
        </>
      ) : (
        <EmptyState icon={ListTodo} title="No leave requests found" message="Change the current filters to bring requests back into view." />
      )}
    </div>
  );
};

export default LeaveRequestsPage;
