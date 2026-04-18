// Owns leave request state and allows employee creation plus admin resolution mutations.
import { createSlice } from '@reduxjs/toolkit';
import { leaveRequests as initialLeaveRequests } from '@/constants/mockData/leaveRequests';

const leavesSlice = createSlice({
  name: 'leaves',
  initialState: {
    requests: initialLeaveRequests,
  },
  reducers: {
    addLeaveRequest: (state, action) => {
      state.requests.unshift(action.payload);
    },
    approveLeave: (state, action) => {
      const request = state.requests.find((entry) => entry.id === action.payload.id);
      if (request) {
        request.status = 'Approved';
        request.resolvedOn = action.payload.resolvedOn;
      }
    },
    rejectLeave: (state, action) => {
      const request = state.requests.find((entry) => entry.id === action.payload.id);
      if (request) {
        request.status = 'Rejected';
        request.resolvedOn = action.payload.resolvedOn;
      }
    },
  },
});

export const { addLeaveRequest, approveLeave, rejectLeave } = leavesSlice.actions;
export default leavesSlice.reducer;
