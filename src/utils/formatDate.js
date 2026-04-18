// Consistent date formatting helper used everywhere dates are rendered in the interface.
export const formatDate = (value, options = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Intl.DateTimeFormat('en-IN', options).format(new Date(value));
