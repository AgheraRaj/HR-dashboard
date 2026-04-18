// Standard page header used across employee and admin screens for title, context, and actions.
const PageHeader = ({ title, subtitle, action }) => (
  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
    <div className="space-y-1">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950">{title}</h1>
      {subtitle ? <p className="text-sm text-muted">{subtitle}</p> : null}
    </div>
    {action ? <div>{action}</div> : null}
  </div>
);

export default PageHeader;
