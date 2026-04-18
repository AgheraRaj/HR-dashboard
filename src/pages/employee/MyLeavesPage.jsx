// Employee leave page showing leave history and a form for raising new requests.
import { useMemo, useRef, useState } from 'react';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import { useDispatch, useSelector } from 'react-redux';
import { BriefcaseMedical, Plus } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { selectCurrentUser } from '@/features/auth/authSlice';
import { getLeavesByEmployee } from '@/features/leaves/leavesSelectors';
import { addLeaveRequest } from '@/features/leaves/leavesSlice';
import { leaveStatuses } from '@/constants/leaveStatuses';
import { leaveTypes } from '@/constants/leaveTypes';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import FilterBar from '@/components/shared/FilterBar';
import LeaveRequestCard from '@/components/shared/LeaveRequestCard';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const filters = [
  { type: 'search', key: 'search', label: 'Search reason' },
  { type: 'select', key: 'status', label: 'Status', options: leaveStatuses.map((status) => ({ label: status, value: status })) },
];

const MyLeavesPage = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);
  const leaves = useSelector((state) => getLeavesByEmployee(state, currentUser.id));
  const [filterValues, setFilterValues] = useState({ search: '', status: 'all' });
  const [formValues, setFormValues] = useState({
    type: leaveTypes[0],
    range: [dayjs('2024-04-25'), dayjs('2024-04-26')],
    headline: '',
    reason: '',
  });
  const scope = useRef(null);

  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 16, duration: 0.45, ease: 'power2.out' });
    gsap.from('[data-leave-card]', { opacity: 0, y: 16, duration: 0.35, stagger: 0.08, ease: 'power2.out' });
  }, { scope });

  const filteredLeaves = useMemo(
    () =>
      leaves.filter((request) => {
        const matchesSearch = request.reason.toLowerCase().includes(filterValues.search.toLowerCase());
        const matchesStatus = filterValues.status === 'all' || request.status === filterValues.status;
        return matchesSearch && matchesStatus;
      }),
    [filterValues.search, filterValues.status, leaves],
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(
      addLeaveRequest({
        id: `LVE-${String(Date.now()).slice(-6)}`,
        employeeId: currentUser.id,
        type: formValues.type,
        fromDate: formValues.range[0].format('YYYY-MM-DD'),
        toDate: formValues.range[1].format('YYYY-MM-DD'),
        reason: formValues.headline || formValues.reason,
        details: formValues.reason,
        status: 'Pending',
        appliedOn: dayjs().format('YYYY-MM-DD'),
        resolvedOn: null,
      }),
    );
    setFormValues((current) => ({ ...current, headline: '', reason: '' }));
  };

  return (
    <div ref={scope} className="space-y-6">
      <PageHeader title="My Leaves" subtitle="Track request history and submit a new leave request." />
      <div className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
        <section className="space-y-4">
          <FilterBar filters={filters} values={filterValues} onChange={(key, value) => setFilterValues((current) => ({ ...current, [key]: value }))} />
          {filteredLeaves.length ? (
            <div className="grid gap-4">
              {filteredLeaves.map((leave) => (
                <div key={leave.id} data-leave-card>
                  <LeaveRequestCard leaveRequest={leave} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon={BriefcaseMedical} title="No leave requests found" message="Adjust the filters or create a new leave request." />
          )}
        </section>
        <section className="panel p-6">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.22em] text-muted">New request</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">Raise leave request</h2>
          </div>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Leave type</label>
              <Select value={formValues.type} onValueChange={(value) => setFormValues((current) => ({ ...current, type: value }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {leaveTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Date range</label>
              <DatePicker.RangePicker
                className="h-11 w-full rounded-2xl"
                value={formValues.range}
                onChange={(value) => value && setFormValues((current) => ({ ...current, range: value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Reason summary</label>
              <Input value={formValues.headline} onChange={(event) => setFormValues((current) => ({ ...current, headline: event.target.value }))} placeholder="Brief reason headline" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Reason details</label>
              <Textarea value={formValues.reason} onChange={(event) => setFormValues((current) => ({ ...current, reason: event.target.value }))} placeholder="Explain the request context" />
            </div>
            <Button type="submit" className="w-full justify-center">
              <Plus className="h-4 w-4" />
              Submit request
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default MyLeavesPage;
