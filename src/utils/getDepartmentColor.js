// Maps department names to consistent Tailwind presentation tokens for tags and accents.
const DEPARTMENT_COLOR_MAP = {
  Engineering: 'bg-sky-50 text-sky-700 border-sky-200',
  Marketing: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  Operations: 'bg-amber-50 text-amber-700 border-amber-200',
  HR: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Finance: 'bg-violet-50 text-violet-700 border-violet-200',
};

export const getDepartmentColor = (department) =>
  DEPARTMENT_COLOR_MAP[department] ?? 'bg-slate-100 text-slate-700 border-slate-200';
