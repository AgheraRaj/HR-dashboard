// Owns the authenticated user session state and allows login/logout mutations only.
import { createSlice } from '@reduxjs/toolkit';
import { employees } from '@/constants/mockData/employees';
import { adminUser } from '@/constants/adminUser';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    currentUser: null,
    isAuthenticated: false,
  },
  reducers: {
    login: (state, action) => {
      const { email, password, role } = action.payload;

      if (role === 'admin' && email === adminUser.email && password === adminUser.password) {
        state.currentUser = {
          id: adminUser.id,
          name: adminUser.name,
          role: adminUser.role,
          email: adminUser.email,
        };
        state.isAuthenticated = true;
        return;
      }

      const employee = employees.find((entry) => entry.email === email && entry.password === password);

      if (role === 'employee' && employee) {
        state.currentUser = {
          id: employee.id,
          name: employee.name,
          role: 'employee',
          email: employee.email,
        };
        state.isAuthenticated = true;
      }
    },
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
    },
  },
});

export const { login, logout } = authSlice.actions;
export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectCurrentRole = (state) => state.auth.currentUser?.role ?? null;
export default authSlice.reducer;
