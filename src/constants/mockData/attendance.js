// Mock attendance records for recent months used across calendars, summaries, and analytics.
import { employees } from '@/constants/mockData/employees';

const statusesByDay = ['Present', 'Present', 'Present', 'Absent', 'Present', 'Leave', 'Present'];
const months = ['2024-02', '2024-03', '2024-04'];
const padTime = (value) => String(value).padStart(2, '0');

export const attendance = employees.flatMap((employee, employeeIndex) =>
  months.flatMap((month, monthIndex) =>
    Array.from({ length: 22 }, (_, dayIndex) => {
      const dayNumber = String(dayIndex + 1).padStart(2, '0');
      const date = `${month}-${dayNumber}`;
      const baseStatus = statusesByDay[(dayIndex + employeeIndex + monthIndex) % statusesByDay.length];
      const isWeekend = new Date(date).getDay() === 0 || new Date(date).getDay() === 6;
      const status = isWeekend ? 'Holiday' : baseStatus;

      return {
        id: `ATT-${employee.id}-${month.replace('-', '')}-${dayNumber}`,
        employeeId: employee.id,
        date,
        status,
        checkIn:
          status === 'Present'
            ? `${padTime(9 + ((employeeIndex + dayIndex) % 2))}:${padTime(15 + ((dayIndex % 3) * 5))}`
            : null,
        checkOut:
          status === 'Present'
            ? `${padTime(18 + (dayIndex % 2))}:${padTime(10 + ((employeeIndex % 4) * 5))}`
            : null,
      };
    }),
  ),
);
