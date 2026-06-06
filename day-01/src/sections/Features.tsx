import { motion } from 'motion/react'
import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { FeatureCardsShowcase } from '../components/features/FeatureCardsShowcase'
import { HandHeart, HandPeace, HandWave } from '../components/icons'
import { Badge } from '../components/ui/Badge'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const featureCards = [
  {
    id: 'calm',
    title: 'Crafted for Calm',
    description:
      'Blends designed for people who want ritual without rush.',
    icon: <HandHeart size={64} />,
    iconPosition: 'right' as const,
  },
  {
    id: 'flavour',
    title: 'Flavour Without the Fuss',
    description:
      'Smooth, bold taste minus the noise and crowded café energy.',
    icon: <HandPeace size={64} />,
    iconPosition: 'left' as const,
  },
  {
    id: 'comfort',
    title: 'Comfort in Every Cup',
    description:
      'A soothing brew for all who prefer breathing room over bustle.',
    icon: <HandWave size={64} />,
    iconPosition: 'right' as const,
  },
]

const headerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export function Features() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <Section id="features" className="bg-background">
      <Container>
        <motion.div
          initial={reducedMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          <motion.p
            variants={headerVariants}
            className="text-center font-sans text-sm font-normal tracking-wide text-foreground"
          >
            <span className="text-muted">//</span> ☕ Why Koffi Exists{' '}
            <span className="text-muted">\\</span>
          </motion.p>

          <motion.h2
            variants={headerVariants}
            className="mx-auto mt-8 max-w-[23ch] text-center font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.08] text-foreground"
          >
            <span className="block">Coffee that gives you</span>
            <span className="mt-1 block">
              <Badge className="normal-case">space to breathe</Badge>
            </span>
          </motion.h2>

          <motion.p
            variants={headerVariants}
            className="mx-auto mt-5 max-w-[42ch] text-center font-sans text-sm font-normal text-muted sm:text-base"
          >
            Because great flavour deserves room, and so do you.
          </motion.p>
        </motion.div>

        <FeatureCardsShowcase
          cards={featureCards}
          className="mt-14 sm:mt-16 lg:mt-20"
        />
      </Container>
    </Section>
  )
}
