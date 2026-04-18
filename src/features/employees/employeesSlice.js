// Owns the employee directory state and allows create, update, and deactivation mutations.
import { createSlice } from '@reduxjs/toolkit';
import { employees as initialEmployees } from '@/constants/mockData/employees';

const employeesSlice = createSlice({
  name: 'employees',
  initialState: {
    employees: initialEmployees,
  },
  reducers: {
    addEmployee: (state, action) => {
      state.employees.unshift(action.payload);
    },
    updateEmployee: (state, action) => {
      const index = state.employees.findIndex((employee) => employee.id === action.payload.id);
      if (index >= 0) {
        state.employees[index] = { ...state.employees[index], ...action.payload };
      }
    },
    deactivateEmployee: (state, action) => {
      const employee = state.employees.find((entry) => entry.id === action.payload);
      if (employee) {
        employee.status = 'Inactive';
      }
    },
  },
});

export const { addEmployee, updateEmployee, deactivateEmployee } = employeesSlice.actions;
export default employeesSlice.reducer;
