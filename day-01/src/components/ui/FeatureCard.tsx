import { forwardRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type FeatureCardProps = {
  title: string
  description: string
  icon: ReactNode
  className?: string
  iconPosition?: 'left' | 'right'
  style?: React.CSSProperties
}

export const FeatureCard = forwardRef<HTMLElement, FeatureCardProps>(
  function FeatureCard(
    { title, description, icon, className, iconPosition = 'left', style },
    ref,
  ) {
    return (
      <article
        ref={ref}
        style={style}
        className={cn(
          'flex w-full max-w-[min(100%,36rem)] gap-6 rounded-3xl bg-secondary p-6 shadow-card-float sm:gap-8 sm:p-8',
          iconPosition === 'right' && 'flex-row-reverse',
          className,
        )}
      >
        <div className="flex shrink-0 items-center text-foreground">{icon}</div>
        <div className="min-w-0 max-w-[55ch]">
          <h3 className="font-sans text-xl font-semibold leading-tight text-foreground sm:text-2xl">
            {title}
          </h3>
          <p className="mt-2 font-sans text-sm font-normal leading-relaxed text-foreground/80 sm:text-base">
            {description}
          </p>
        </div>
      </article>
    )
  },
)

FeatureCard.displayName = 'FeatureCard'
