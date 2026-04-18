// Calculates weekday counts for a given month to support attendance totals and summaries.
export const calculateWorkingDays = (month, year) => {
  const date = new Date(year, month, 1);
  let total = 0;

  while (date.getMonth() === month) {
    const day = date.getDay();
    if (day !== 0 && day !== 6) {
      total += 1;
    }
    date.setDate(date.getDate() + 1);
  }

  return total;
};
