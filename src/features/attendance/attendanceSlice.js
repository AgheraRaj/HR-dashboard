// Owns attendance records state and allows admin attendance marking and record updates.
import { createSlice } from '@reduxjs/toolkit';
import { attendance as initialAttendance } from '@/constants/mockData/attendance';

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState: {
    records: initialAttendance,
  },
  reducers: {
    markAttendance: (state, action) => {
      state.records.unshift(action.payload);
    },
    updateRecord: (state, action) => {
      const index = state.records.findIndex((record) => record.id === action.payload.id);
      if (index >= 0) {
        state.records[index] = { ...state.records[index], ...action.payload };
      }
    },
  },
});

export const { markAttendance, updateRecord } = attendanceSlice.actions;
export default attendanceSlice.reducer;
