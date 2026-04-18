// Tooltip primitives used by the attendance calendar day status hover state.
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils';

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export const TooltipContent = ({ className, ...props }) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      sideOffset={8}
      className={cn('z-50 rounded-xl bg-slate-950 px-3 py-2 text-xs text-white shadow-lg', className)}
      {...props}
    />
  </TooltipPrimitive.Portal>
);
