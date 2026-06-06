import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { FeatureCard, type FeatureCardProps } from '../ui/FeatureCard'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'

export type FeatureCardConfig = FeatureCardProps & {
  id: string
}

type FeatureCardsShowcaseProps = {
  cards: FeatureCardConfig[]
  className?: string
}

/** Staggered overlap — positions relative to centered scene box */
const CARD_LAYOUT = [
  {
    placement: 'left-0 top-0 z-30 w-full max-w-[32rem]',
    rotate: -4,
    parallax: 28,
    iconPosition: 'right' as const,
  },
  {
    placement:
      'left-[10%] top-[10.5rem] z-20 w-full max-w-[33rem] sm:top-[11.5rem] lg:top-[12rem]',
    rotate: 4,
    parallax: -18,
    iconPosition: 'left' as const,
  },
  {
    placement:
      'left-[2%] top-[21rem] z-10 w-full max-w-[32rem] sm:top-[23rem] lg:top-[24.5rem]',
    rotate: -3,
    parallax: 22,
    iconPosition: 'right' as const,
  },
]

type ShowcaseCardProps = {
  card: FeatureCardConfig
  index: number
  reducedMotion: boolean
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}

function ShowcaseCard({
  card,
  index,
  reducedMotion,
  scrollYProgress,
}: ShowcaseCardProps) {
  const layout = CARD_LAYOUT[index] ?? CARD_LAYOUT[0]
  const drift = useTransform(
    scrollYProgress,
    [0, 1],
    [layout.parallax, -layout.parallax],
  )

  const cardContent = (
    <FeatureCard
      title={card.title}
      description={card.description}
      icon={card.icon}
      iconPosition={card.iconPosition ?? layout.iconPosition}
    />
  )

  if (reducedMotion) {
    return (
      <div
        className="relative mx-auto mb-8 w-full max-w-[32rem]"
        style={{ transform: `rotate(${layout.rotate}deg)` }}
      >
        {cardContent}
      </div>
    )
  }

  return (
    <motion.div
      className={cn('absolute', layout.placement)}
      style={reducedMotion ? undefined : { y: drift }}
      initial={{
        opacity: 0,
        y: 72,
        rotate: layout.rotate * 2.2,
        scale: 0.94,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: layout.rotate,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.35, margin: '0px 0px -8% 0px' }}
      transition={{
        duration: 0.75,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {cardContent}
    </motion.div>
  )
}

function MobileCard({
  card,
  index,
  reducedMotion,
}: Omit<ShowcaseCardProps, 'scrollYProgress'>) {
  const layout = CARD_LAYOUT[index] ?? CARD_LAYOUT[0]
  const content = (
    <FeatureCard
      title={card.title}
      description={card.description}
      icon={card.icon}
      iconPosition={card.iconPosition ?? layout.iconPosition}
    />
  )

  if (reducedMotion) {
    return (
      <div
        className="mx-auto w-full max-w-[32rem]"
        style={{ transform: `rotate(${layout.rotate}deg)` }}
      >
        {content}
      </div>
    )
  }

  return (
    <motion.div
      className="mx-auto w-full max-w-[32rem]"
      style={{ transform: `rotate(${layout.rotate}deg)` }}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  )
}

export function FeatureCardsShowcase({
  cards,
  className,
}: FeatureCardsShowcaseProps) {
  const reducedMotion = usePrefersReducedMotion()
  const sceneRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start end', 'end start'],
  })

  return (
    <div
      ref={sceneRef}
      className={cn('mx-auto flex w-full max-w-4xl flex-col items-center', className)}
    >
      {/* Phone / tablet: spaced column (no overlap) */}
      <div
        className={cn(
          'flex w-full max-w-[32rem] flex-col items-center gap-10',
          reducedMotion && 'gap-8',
          'lg:hidden',
        )}
      >
        {cards.map((card, index) => (
          <MobileCard
            key={card.id}
            card={card}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>

      {/* Desktop: centered stagger + overlap */}
      <div
        className={cn(
          'relative mx-auto hidden min-h-[48rem] w-full max-w-[34rem] lg:block',
          reducedMotion && 'flex min-h-0 flex-col items-center gap-8',
        )}
      >
        {cards.map((card, index) =>
          reducedMotion ? (
            <MobileCard
              key={card.id}
              card={card}
              index={index}
              reducedMotion
            />
          ) : (
            <ShowcaseCard
              key={card.id}
              card={card}
              index={index}
              reducedMotion={false}
              scrollYProgress={scrollYProgress}
            />
          ),
        )}
      </div>
    </div>
  )
}
