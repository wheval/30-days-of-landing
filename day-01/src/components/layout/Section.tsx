import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type SectionProps = {
  id?: string
  children: ReactNode
  className?: string
  /** Skip default vertical padding (e.g. tight hero) */
  bleed?: boolean
  as?: 'section' | 'footer'
}

export function Section({
  id,
  children,
  className,
  bleed = false,
  as: Tag = 'section',
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn('w-full', !bleed && 'py-16 sm:py-24', className)}
    >
      {children}
    </Tag>
  )
}
