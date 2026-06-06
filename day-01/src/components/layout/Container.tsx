import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ContainerProps = {
  children: ReactNode
  className?: string
  /** narrow = prose/hero copy, default = standard, wide = bento grids */
  size?: 'narrow' | 'default' | 'wide'
}

const maxWidth = {
  narrow: 'max-w-3xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
} as const

export function Container({
  children,
  className,
  size = 'default',
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full ',
        maxWidth[size],
        className,
      )}
    >
      {children}
    </div>
  )
}
