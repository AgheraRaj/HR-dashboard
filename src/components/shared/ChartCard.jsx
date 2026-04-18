// Chart wrapper used by analytics sections to keep titles and panel styling consistent.
const ChartCard = ({ title, subtitle, children }) => (
  <section className="panel overflow-hidden">
    <header className="panel-header">
      <div>
        <h3 className="font-display text-lg font-semibold text-slate-950">{title}</h3>
        {subtitle ? <p className="text-sm text-muted">{subtitle}</p> : null}
      </div>
    </header>
    <div className="p-6">{children}</div>
  </section>
);

export default ChartCard;
