import { motion } from 'motion/react'
import type { ButtonHTMLAttributes } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'

type GlowButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragStart' | 'onDragEnd'
>

export function GlowButton({ className, children, ...props }: GlowButtonProps) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <motion.button
      type="button"
      className={cn(
        'relative rounded-full border border-white/10 bg-surface px-8 py-3.5 text-sm font-semibold text-foreground shadow-[0_0_40px_rgba(43,92,255,0.55),0_0_80px_rgba(43,92,255,0.25)] transition-[box-shadow,transform] hover:shadow-[0_0_50px_rgba(79,140,255,0.7),0_0_100px_rgba(43,92,255,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
