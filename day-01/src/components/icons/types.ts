import type { SVGProps } from 'react'

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> & {
  /** Render width in px; height follows the icon aspect ratio */
  size?: number
  /** Accessible label; omit for decorative icons */
  title?: string
}
