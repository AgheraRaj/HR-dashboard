// Calculates remaining leave balance from approved leave requests and is reused across profile and modal views.
import { useMemo } from 'react';

const DEFAULT_LEAVE_ALLOWANCE = 24;

export const useLeaveBalance = (leaveRequests) =>
  useMemo(() => {
    const approvedDays = leaveRequests
      .filter((request) => request.status === 'Approved')
      .reduce((total, request) => {
        const from = new Date(request.fromDate);
        const to = new Date(request.toDate);
        const days = Math.floor((to - from) / (1000 * 60 * 60 * 24)) + 1;
        return total + days;
      }, 0);

    return {
      allowance: DEFAULT_LEAVE_ALLOWANCE,
      used: approvedDays,
      remaining: Math.max(DEFAULT_LEAVE_ALLOWANCE - approvedDays, 0),
    };
  }, [leaveRequests]);
