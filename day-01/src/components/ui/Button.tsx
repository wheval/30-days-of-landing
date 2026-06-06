import { motion, type TargetAndTransition } from 'motion/react'
import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'

const faceVariants = {
  primary: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  outline:
    'border-2 border-primary bg-transparent text-foreground-inverse',
  ghost: 'bg-transparent text-foreground',
} as const

const shadowVariants = {
  primary: 'bg-shadow',
  secondary: 'bg-shadow-secondary',
  outline: 'bg-shadow',
  ghost: 'bg-transparent',
} as const

const sizes = {
  sm: 'min-h-9 px-4 text-xs font-bold tracking-wide uppercase',
  md: 'min-h-11 px-6 text-sm font-bold tracking-wide uppercase',
  lg: 'min-h-12 px-8 text-sm font-bold tracking-wide uppercase',
} as const

type Variant = keyof typeof faceVariants
type Size = keyof typeof sizes

const springPop = { type: 'spring' as const, stiffness: 620, damping: 14, mass: 0.55 }
const springShadow = { type: 'spring' as const, stiffness: 280, damping: 16, mass: 0.8 }
const springWobble = { type: 'spring' as const, stiffness: 400, damping: 11, mass: 0.45 }

type MotionSafeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragStart' | 'onDragEnd'
>

type MotionSafeAnchorProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragStart' | 'onDragEnd'
>

function ButtonLabel({
  children,
  wild,
}: {
  children: ReactNode
  wild: boolean
}) {
  if (!wild || typeof children !== 'string') {
    return <span className="relative z-10">{children}</span>
  }

  return (
    <motion.span
      className="relative z-10 inline-flex"
      initial="rest"
      whileHover="hover"
      whileTap="tap"
    >
      {children.split('').map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="inline-block"
          variants={{
            rest: { y: 0, rotate: 0, scale: 1 },
            hover: {
              y: -7,
              rotate: i % 2 === 0 ? -14 : 14,
              scale: 1.12,
              transition: {
                ...springWobble,
                delay: i * 0.018,
              },
            },
            tap: {
              y: 2,
              rotate: i % 2 === 0 ? 8 : -8,
              scale: 0.92,
              transition: { delay: i * 0.008, ...springPop },
            },
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  )
}

type WildButtonCoreProps = {
  variant: Variant
  size: Size
  className?: string
  children: ReactNode
} & (
  | ({ as?: 'button' } & MotionSafeButtonProps)
  | ({ as: 'a' } & MotionSafeAnchorProps)
)

function WildButtonCore({
  variant,
  size,
  className,
  children,
  as = 'button',
  ...props
}: WildButtonCoreProps) {
  const reducedMotion = usePrefersReducedMotion()
  const isGhost = variant === 'ghost'
  const Component = as === 'a' ? motion.a : motion.button

  const baseClass =
    'relative z-10 inline-flex items-center justify-center overflow-visible rounded-xl select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50'

  if (reducedMotion) {
    return (
      <Component
        className={cn(
          baseClass,
          faceVariants[variant],
          sizes[size],
          !isGhost && 'shadow-brutal-primary',
          className,
        )}
        {...(props as MotionSafeButtonProps & MotionSafeAnchorProps)}
      >
        {children}
      </Component>
    )
  }

  const hoverFace: TargetAndTransition = isGhost
    ? { y: -2, scale: 1.02 }
    : {
        y: -10,
        scale: 1.04,
        rotate: [0, -3, 4, -2, 1, 0],
        transition: {
          rotate: { duration: 0.45, ease: 'easeInOut' },
          y: springPop,
          scale: springPop,
        },
      }

  const tapFace: TargetAndTransition = isGhost
    ? { scale: 0.96 }
    : {
        y: 4,
        scaleX: 1.18,
        scaleY: 0.72,
        rotate: [0, 6, -5, 3, 0],
        transition: {
          rotate: { duration: 0.35 },
          default: springPop,
        },
      }

  const hoverShadow: TargetAndTransition = {
    x: 12,
    y: 14,
    rotate: -6,
    scaleX: 1.08,
    scaleY: 1.02,
    skewX: -4,
  }

  const tapShadow: TargetAndTransition = {
    x: 28,
    y: 32,
    rotate: 18,
    scale: 0.75,
    opacity: 0.35,
    skewX: 12,
  }

  return (
    <span className={cn('relative inline-flex', className)}>
      {!isGhost && (
        <motion.span
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-0 rounded-xl',
            shadowVariants[variant],
          )}
          initial={{ x: 5, y: 5, rotate: 0 }}
          whileHover={hoverShadow}
          whileTap={tapShadow}
          transition={springShadow}
        />
      )}

      {!isGhost && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl border-2 border-primary"
          initial={{ opacity: 0, scale: 1 }}
          whileHover={{
            opacity: [0, 0.55, 0.25],
            scale: [1, 1.22, 1.12],
            rotate: [0, 8, -4],
          }}
          transition={{ duration: 0.5 }}
        />
      )}

      <Component
        className={cn(baseClass, faceVariants[variant], sizes[size])}
        style={{ transformOrigin: 'center center' }}
        whileHover={hoverFace}
        whileTap={tapFace}
        transition={springPop}
        {...(props as MotionSafeButtonProps & MotionSafeAnchorProps)}
      >
        <ButtonLabel wild={!isGhost}>{children}</ButtonLabel>
      </Component>
    </span>
  )
}

type ButtonProps = MotionSafeButtonProps & {
  variant?: Variant
  size?: Size
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <WildButtonCore
      as="button"
      type={type}
      variant={variant}
      size={size}
      className={className}
      {...props}
    >
      {children}
    </WildButtonCore>
  )
}

type ButtonLinkProps = MotionSafeAnchorProps & {
  variant?: Variant
  size?: Size
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <WildButtonCore as="a" variant={variant} size={size} className={className} {...props}>
      {children}
    </WildButtonCore>
  )
}
