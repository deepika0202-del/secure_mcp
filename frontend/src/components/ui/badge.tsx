import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1',
  {
    variants: {
      variant: {
        neutral: 'bg-slate-900/60 text-slate-200 ring-slate-700/60',
        success: 'bg-emerald-500/12 text-emerald-200 ring-emerald-500/25',
        info: 'bg-cyan-500/10 text-cyan-200 ring-cyan-500/25',
        warning: 'bg-amber-500/12 text-amber-200 ring-amber-500/25',
        critical: 'bg-red-500/12 text-red-200 ring-red-500/25',
      },
    },
    defaultVariants: { variant: 'neutral' },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

