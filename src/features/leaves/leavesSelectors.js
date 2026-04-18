// Derives all leave requests for admin tables and dashboard activity views.
export const getLeaveRequests = (state) => state.leaves.requests;

// Derives pending leave requests for admin review queues and dashboard highlights.
export const getPendingLeaves = (state) =>
  state.leaves.requests.filter((request) => request.status === 'Pending');

// Derives leave requests for one employee for employee history and modal balance views.
export const getLeavesByEmployee = (state, employeeId) =>
  state.leaves.requests.filter((request) => request.employeeId === employeeId);

// Derives leave request counts by status for summary cards and analytics visuals.
export const getLeaveCountByStatus = (state, status) =>
  state.leaves.requests.filter((request) => request.status === status).length;
