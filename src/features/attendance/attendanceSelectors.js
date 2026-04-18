// Derives all attendance records for attendance pages and analytics cards.
export const getAttendanceRecords = (state) => state.attendance.records;

// Derives attendance records for one employee for calendars, modals, and employee pages.
export const getAttendanceByEmployee = (state, employeeId) =>
  state.attendance.records.filter((record) => record.employeeId === employeeId);

// Derives attendance records for a target month for dashboard and attendance filters.
export const getAttendanceByMonth = (state, month, year) =>
  state.attendance.records.filter((record) => {
    const date = new Date(record.date);
    return date.getMonth() === month && date.getFullYear() === year;
  });

// Derives today's present count for admin dashboard summary cards.
export const getPresentTodayCount = (state, targetDate) =>
  state.attendance.records.filter((record) => record.date === targetDate && record.status === 'Present').length;
