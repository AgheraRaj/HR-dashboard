// Admin attendance page showing employee-level monthly attendance views with selection controls.
import { useMemo, useRef, useState } from 'react';
import { Table } from 'antd';
import { useSelector } from 'react-redux';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { getAttendanceByEmployee } from '@/features/attendance/attendanceSelectors';
import { getEmployees } from '@/features/employees/employeesSelectors';
import AttendanceSummaryRow from '@/components/shared/AttendanceSummaryRow';
import AttendanceCalendar from '@/components/shared/AttendanceCalendar';
import FilterBar from '@/components/shared/FilterBar';
import Button from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';

const AttendancePage = () => {
  const employees = useSelector(getEmployees);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(employees[0]?.id ?? null);
  const [cursor, setCursor] = useState({ month: 3, year: 2024 });
  const scope = useRef(null);

  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 16, duration: 0.45, ease: 'power2.out' });
  }, { scope });

  const records = useSelector((state) => (selectedEmployeeId ? getAttendanceByEmployee(state, selectedEmployeeId) : []));
  const monthRecords = useMemo(
    () =>
      records.filter((record) => {
        const date = new Date(record.date);
        return date.getMonth() === cursor.month && date.getFullYear() === cursor.year;
      }),
    [cursor.month, cursor.year, records],
  );

  const employeeMap = useMemo(() => Object.fromEntries(employees.map((employee) => [employee.id, employee])), [employees]);

  return (
    <div ref={scope} className="space-y-6">
      <PageHeader
        title="Attendance"
        subtitle="Review monthly records by employee with a visual calendar and list summary."
        action={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setCursor((current) => {
              const next = new Date(current.year, current.month - 1, 1);
              return { month: next.getMonth(), year: next.getFullYear() };
            })}><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="secondary" onClick={() => setCursor((current) => {
              const next = new Date(current.year, current.month + 1, 1);
              return { month: next.getMonth(), year: next.getFullYear() };
            })}><ChevronRight className="h-4 w-4" /></Button>
          </div>
        }
      />
      <FilterBar
        filters={[
          {
            type: 'select',
            key: 'employeeId',
            label: 'Employee',
            options: employees.map((employee) => ({ label: employee.name, value: employee.id })),
          },
        ]}
        values={{ employeeId: selectedEmployeeId }}
        onChange={(_, value) => setSelectedEmployeeId(value === 'all' ? employees[0]?.id : value)}
      />
      <AttendanceCalendar records={monthRecords} month={cursor.month} year={cursor.year} />
      <div className="panel overflow-hidden p-4">
        <Table
          rowKey="id"
          dataSource={monthRecords.slice(0, 12)}
          pagination={{ pageSize: 6 }}
          columns={[
            {
              title: 'Attendance Summary',
              key: 'summary',
              render: (_, record) => <AttendanceSummaryRow record={record} employeeName={employeeMap[record.employeeId]?.name ?? record.employeeId} />,
            },
          ]}
        />
      </div>
    </div>
  );
};

export default AttendancePage;
