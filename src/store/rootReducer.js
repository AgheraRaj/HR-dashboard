// Combines feature reducers into the single application state tree.
import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/authSlice';
import employeesReducer from '@/features/employees/employeesSlice';
import attendanceReducer from '@/features/attendance/attendanceSlice';
import leavesReducer from '@/features/leaves/leavesSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  employees: employeesReducer,
  attendance: attendanceReducer,
  leaves: leavesReducer,
});

export default rootReducer;
