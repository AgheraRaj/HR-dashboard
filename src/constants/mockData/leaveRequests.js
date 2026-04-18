// Mock leave requests used by employee leave history, admin approvals, and balance calculations.
export const leaveRequests = [
  { id: 'LVE-001', employeeId: 'EMP-001', type: 'Sick Leave', fromDate: '2024-04-20', toDate: '2024-04-21', reason: 'Fever and rest', status: 'Pending', appliedOn: '2024-04-18', resolvedOn: null },
  { id: 'LVE-002', employeeId: 'EMP-002', type: 'Casual Leave', fromDate: '2024-03-12', toDate: '2024-03-13', reason: 'Family event', status: 'Approved', appliedOn: '2024-03-01', resolvedOn: '2024-03-03' },
  { id: 'LVE-003', employeeId: 'EMP-003', type: 'Earned Leave', fromDate: '2024-02-26', toDate: '2024-02-29', reason: 'Planned trip', status: 'Rejected', appliedOn: '2024-02-10', resolvedOn: '2024-02-12' },
  { id: 'LVE-004', employeeId: 'EMP-004', type: 'Sick Leave', fromDate: '2024-04-04', toDate: '2024-04-05', reason: 'Migraine recovery', status: 'Approved', appliedOn: '2024-04-02', resolvedOn: '2024-04-03' },
  { id: 'LVE-005', employeeId: 'EMP-005', type: 'Casual Leave', fromDate: '2024-03-22', toDate: '2024-03-22', reason: 'Personal errand', status: 'Approved', appliedOn: '2024-03-15', resolvedOn: '2024-03-16' },
  { id: 'LVE-006', employeeId: 'EMP-006', type: 'Earned Leave', fromDate: '2024-04-15', toDate: '2024-04-17', reason: 'Short vacation', status: 'Pending', appliedOn: '2024-04-08', resolvedOn: null },
  { id: 'LVE-007', employeeId: 'EMP-007', type: 'Sick Leave', fromDate: '2024-02-14', toDate: '2024-02-15', reason: 'Seasonal flu', status: 'Approved', appliedOn: '2024-02-12', resolvedOn: '2024-02-12' },
  { id: 'LVE-008', employeeId: 'EMP-008', type: 'Casual Leave', fromDate: '2024-04-24', toDate: '2024-04-26', reason: 'Family travel', status: 'Pending', appliedOn: '2024-04-10', resolvedOn: null },
  { id: 'LVE-009', employeeId: 'EMP-009', type: 'Earned Leave', fromDate: '2024-03-08', toDate: '2024-03-11', reason: 'Wedding attendance', status: 'Approved', appliedOn: '2024-02-25', resolvedOn: '2024-02-27' },
  { id: 'LVE-010', employeeId: 'EMP-010', type: 'Sick Leave', fromDate: '2024-02-19', toDate: '2024-02-20', reason: 'Recovery period', status: 'Rejected', appliedOn: '2024-02-17', resolvedOn: '2024-02-18' },
  { id: 'LVE-011', employeeId: 'EMP-011', type: 'Casual Leave', fromDate: '2024-04-09', toDate: '2024-04-10', reason: 'Personal work', status: 'Approved', appliedOn: '2024-03-30', resolvedOn: '2024-04-01' },
  { id: 'LVE-012', employeeId: 'EMP-012', type: 'Earned Leave', fromDate: '2024-04-29', toDate: '2024-04-30', reason: 'Long weekend extension', status: 'Pending', appliedOn: '2024-04-15', resolvedOn: null },
  { id: 'LVE-013', employeeId: 'EMP-013', type: 'Sick Leave', fromDate: '2024-03-04', toDate: '2024-03-05', reason: 'Health checkup', status: 'Approved', appliedOn: '2024-02-28', resolvedOn: '2024-02-29' },
  { id: 'LVE-014', employeeId: 'EMP-014', type: 'Casual Leave', fromDate: '2024-02-09', toDate: '2024-02-09', reason: 'Bank visit', status: 'Approved', appliedOn: '2024-02-07', resolvedOn: '2024-02-07' },
  { id: 'LVE-015', employeeId: 'EMP-015', type: 'Earned Leave', fromDate: '2024-03-25', toDate: '2024-03-27', reason: 'Family function', status: 'Rejected', appliedOn: '2024-03-10', resolvedOn: '2024-03-12' },
  { id: 'LVE-016', employeeId: 'EMP-016', type: 'Casual Leave', fromDate: '2024-04-18', toDate: '2024-04-18', reason: 'Local travel', status: 'Pending', appliedOn: '2024-04-11', resolvedOn: null },
];
