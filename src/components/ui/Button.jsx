// Button variants used across forms, page headers, tables, and card actions.
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-2xl text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary px-4 py-2.5 text-primary-foreground hover:bg-primary/90',
        secondary: 'border border-border bg-white px-4 py-2.5 text-slate-800 hover:bg-slate-50',
        ghost: 'px-3 py-2 text-slate-700 hover:bg-slate-100',
        danger: 'bg-danger px-4 py-2.5 text-white hover:bg-danger/90',
      },
      size: {
        default: '',
        sm: 'px-3 py-2 text-xs',
        lg: 'px-5 py-3',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

const Button = ({ className, variant, size, asChild = false, ...props }) => {
  const Comp = asChild ? 'span' : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
};

export default Button;
