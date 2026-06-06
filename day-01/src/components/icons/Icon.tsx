import type { ComponentType, SVGProps } from 'react'
import { cn } from '../../lib/cn'
import type { IconProps } from './types'

type SvgComponent = ComponentType<SVGProps<SVGSVGElement>>

export function createIcon(
  Graphic: SvgComponent,
  displayName: string,
  aspectRatio: number,
) {
  function Icon({ size = 64, className, title, ...props }: IconProps) {
    const width = size
    const height = Math.round(size * aspectRatio)

    return (
      <Graphic
        width={width}
        height={height}
        className={cn('shrink-0', className)}
        role={title ? 'img' : 'graphics-symbol'}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        focusable={false}
        {...props}
      />
    )
  }

  Icon.displayName = displayName
  return Icon
}
