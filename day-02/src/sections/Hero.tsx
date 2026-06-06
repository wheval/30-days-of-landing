import { motion } from 'motion/react'
import { CardFan } from '../components/gallery/CardFan'
import { GlowButton } from '../components/ui/GlowButton'
import { SketchHighlight } from '../components/ui/SketchHighlight'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section className="relative min-h-svh overflow-hidden pb-8">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-glow pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" aria-hidden />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-16 text-center sm:pt-20 lg:pt-24">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mb-8 flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
          aria-hidden
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className="text-foreground"
          >
            <path
              d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease }}
          className="max-w-[22ch] font-display text-[clamp(1.75rem,5.5vw,3.25rem)] font-extrabold uppercase leading-[1.08] tracking-tight text-foreground sm:max-w-[24ch]"
        >
          A <SketchHighlight>Creative</SketchHighlight> video creation agency
          that drives engagement
        </motion.h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease }}
          className="mt-6 max-w-[52ch] text-sm leading-relaxed text-muted sm:text-base"
        >
          We enhance businesses&apos; ability to boost customer engagement
          through the integration of personalized and interactive elements into
          their videos.
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease }}
          className="mt-9"
        >
          <GlowButton>Generate Cards</GlowButton>
        </motion.div>
      </div>

      <CardFan />
    </section>
  )
}
