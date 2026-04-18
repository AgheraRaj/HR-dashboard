// Empty state block used when a page, table, or list has no records to render.
import Button from '@/components/ui/Button';

const EmptyState = ({ icon: Icon, title, message, ctaLabel, onCtaClick }) => (
  <div className="panel flex flex-col items-center justify-center gap-4 px-6 py-12 text-center">
    {Icon ? (
      <div className="rounded-3xl bg-primary/10 p-4 text-primary">
        <Icon className="h-8 w-8" />
      </div>
    ) : null}
    <div className="space-y-2">
      <h3 className="font-display text-xl font-semibold text-slate-950">{title}</h3>
      <p className="max-w-md text-sm text-muted">{message}</p>
    </div>
    {ctaLabel && onCtaClick ? (
      <Button variant="secondary" onClick={onCtaClick}>
        {ctaLabel}
      </Button>
    ) : null}
  </div>
);

export default EmptyState;
