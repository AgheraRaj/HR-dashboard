// Derives the full employee list for admin directory pages and supporting views.
export const getEmployees = (state) => state.employees.employees;

// Derives active employees for admin stats and operational lists.
export const getActiveEmployees = (state) =>
  state.employees.employees.filter((employee) => employee.status === 'Active');

// Derives employees filtered by department for admin tables and analytics slices.
export const getEmployeesByDepartment = (state, department) =>
  state.employees.employees.filter((employee) => employee.department === department);

// Derives a single employee record by id for profile, modal, and auth-linked views.
export const getEmployeeById = (state, employeeId) =>
  state.employees.employees.find((employee) => employee.id === employeeId);
