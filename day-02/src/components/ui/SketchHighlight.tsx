import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type SketchHighlightProps = {
  children: ReactNode
  className?: string
}

export function SketchHighlight({ children, className }: SketchHighlightProps) {
  return (
    <span
      className={cn(
        'sketch-box inline-block px-2 py-0.5 text-foreground',
        className,
      )}
    >
      {children}
    </span>
  )
}
