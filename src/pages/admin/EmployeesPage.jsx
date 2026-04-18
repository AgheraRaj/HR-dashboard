// Admin employees page showing searchable workforce records and quick-view details.
import { useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { UsersRound } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { departments } from '@/constants/departments';
import { getEmployees } from '@/features/employees/employeesSelectors';
import EmptyState from '@/components/ui/EmptyState';
import PageHeader from '@/components/ui/PageHeader';
import EmployeeTable from '@/components/shared/EmployeeTable';
import FilterBar from '@/components/shared/FilterBar';
import QuickViewModal from '@/components/shared/QuickViewModal';

const filters = [
  { type: 'search', key: 'search', label: 'Search employee' },
  { type: 'select', key: 'department', label: 'Department', options: departments.map((department) => ({ label: department, value: department })) },
  { type: 'select', key: 'status', label: 'Status', options: ['Active', 'Inactive'].map((status) => ({ label: status, value: status })) },
];

const EmployeesPage = () => {
  const employees = useSelector(getEmployees);
  const [filterValues, setFilterValues] = useState({ search: '', department: 'all', status: 'all' });
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const scope = useRef(null);

  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 16, duration: 0.45, ease: 'power2.out' });
    gsap.from('.ant-table-row', { opacity: 0, y: 12, duration: 0.25, stagger: 0.03, ease: 'power2.out', delay: 0.15 });
  }, { scope });

  const filteredEmployees = useMemo(
    () =>
      employees.filter((employee) => {
        const matchesSearch =
          employee.name.toLowerCase().includes(filterValues.search.toLowerCase()) ||
          employee.email.toLowerCase().includes(filterValues.search.toLowerCase());
        const matchesDepartment = filterValues.department === 'all' || employee.department === filterValues.department;
        const matchesStatus = filterValues.status === 'all' || employee.status === filterValues.status;
        return matchesSearch && matchesDepartment && matchesStatus;
      }),
    [employees, filterValues.department, filterValues.search, filterValues.status],
  );

  return (
    <div ref={scope} className="space-y-6">
      <PageHeader title="Employees" subtitle="Search, filter, and inspect the workforce directory." />
      <FilterBar filters={filters} values={filterValues} onChange={(key, value) => setFilterValues((current) => ({ ...current, [key]: value }))} />
      {filteredEmployees.length ? (
        <div className="panel overflow-hidden p-4">
          <EmployeeTable data={filteredEmployees} onView={setSelectedEmployee} />
        </div>
      ) : (
        <EmptyState icon={UsersRound} title="No employees match the current filters" message="Try another search term or remove one of the active filters." />
      )}
      <QuickViewModal employee={selectedEmployee} isOpen={Boolean(selectedEmployee)} onClose={() => setSelectedEmployee(null)} />
    </div>
  );
};

export default EmployeesPage;
