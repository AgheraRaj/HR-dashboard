// Calculates attendance totals for a target record set and is reused by profile, modal, and dashboard views.
import { useMemo } from 'react';

const BASE_COUNTS = { present: 0, absent: 0, leave: 0, holiday: 0 };

export const useAttendanceStats = (records) =>
  useMemo(
    () =>
      records.reduce((totals, record) => {
        if (record.status === 'Present') totals.present += 1;
        if (record.status === 'Absent') totals.absent += 1;
        if (record.status === 'Leave') totals.leave += 1;
        if (record.status === 'Holiday') totals.holiday += 1;
        return totals;
      }, { ...BASE_COUNTS }),
    [records],
  );
