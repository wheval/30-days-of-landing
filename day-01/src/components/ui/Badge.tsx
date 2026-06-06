import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type BadgeProps = {
  children: ReactNode
  className?: string
}

/** Pink highlight strip — tight padding, sharp corners */
export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'box-decoration-clone bg-primary px-1.5 py-0 text-primary-foreground leading-none',
        className,
      )}
    >
      {children}
    </span>
  )
}
