import * as React from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'
import { cn } from '../../lib/utils'

export const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root
    ref={ref}
    className={cn(
      'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full ring-1 ring-slate-700/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-emerald-500/20 data-[state=checked]:ring-emerald-500/30 data-[state=unchecked]:bg-slate-900/70',
      className
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        'pointer-events-none block h-5 w-5 translate-x-0.5 rounded-full bg-slate-200 shadow ring-1 ring-slate-900/30 transition-transform data-[state=checked]:translate-x-[22px] data-[state=checked]:bg-emerald-200'
      )}
    />
  </SwitchPrimitive.Root>
))
Switch.displayName = 'Switch'

