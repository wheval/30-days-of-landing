import { motion } from 'motion/react'
import { Container } from '../components/layout/Container'
import { staggerContainer, staggerItem } from '../components/motion/PageEntrance'
import { Badge } from '../components/ui/Badge'
import { ButtonLink } from '../components/ui/Button'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { cn } from '../lib/cn'

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="bg-background px-4 pt-4 pb-3 sm:px-6 sm:pt-6 sm:pb-4 lg:px-8 lg:pt-8 lg:pb-6">
      <motion.header
          className={cn(
            'hero-grain relative overflow-hidden rounded-[2rem] bg-background-hero text-foreground-inverse sm:rounded-[2.5rem] lg:rounded-[3rem]',
          )}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <Container className="relative py-12 sm:py-16 ">
            <motion.div
              variants={reducedMotion ? undefined : staggerContainer}
              initial={reducedMotion ? false : 'hidden'}
              animate={reducedMotion ? undefined : 'visible'}
              className="flex flex-col"
            >
              <motion.div
                variants={reducedMotion ? undefined : staggerItem}
                className="flex items-center justify-between gap-4"
              >
                <a
                  href="/"
                  className="inline-flex items-center gap-3"
                  aria-label="KOFFI home"
                >
                  <img
                    src="/koffi_logo.svg"
                    alt=""
                    width={107}
                    height={22}
                    className="h-5 w-auto sm:h-6"
                  />
                </a>
                <ButtonLink href="#blends" variant="primary" size="sm">
                  Explore blends
                </ButtonLink>
              </motion.div>

              <div className="relative mt-12 lg:mt-16">
                <div className="relative z-10 max-w-[min(100%,42rem)] lg:max-w-[55%]">
                  <motion.h1
                    variants={reducedMotion ? undefined : staggerItem}
                    className="max-w-[15ch] font-display text-[clamp(2.25rem,6vw,3.75rem)] font-bold uppercase leading-[1.05] tracking-tight"
                  >
                    <span className="block">Love for Koffi,</span>
                    <span className="block">
                      Fear of{' '}
                      <Badge className="align-middle uppercase">small</Badge>
                    </span>
                    <span className="block">places.</span>
                  </motion.h1>

                  <motion.p
                    variants={reducedMotion ? undefined : staggerItem}
                    className="mt-8 max-w-[55ch] font-sans text-sm font-normal leading-relaxed text-foreground-inverse/95 sm:mt-10 sm:text-base"
                  >
                    Great Koffi deserves room to breathe, and so do you.
                    Discover blends crafted for comfort, calm, and a little
                    escape in every sip.
                  </motion.p>

                  <motion.div
                    variants={reducedMotion ? undefined : staggerItem}
                    className="mt-10 flex flex-wrap gap-4 sm:mt-12 sm:gap-5"
                  >
                    <ButtonLink href="#shop" variant="primary" size="lg">
                      Shop our Koffi
                    </ButtonLink>
                    <ButtonLink href="#mug" variant="secondary" size="lg">
                      Make your mug happy
                    </ButtonLink>
                  </motion.div>
                </div>

                <motion.img
                  variants={reducedMotion ? undefined : staggerItem}
                  src="/assets/hero.png"
                  alt=""
                  width={720}
                  height={720}
                  className="pointer-events-none mx-auto mt-12 w-full max-w-md object-contain sm:mt-14 lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:max-h-[min(80vh,720px)] lg:max-w-[min(48vw,520px)] lg:translate-y-6"
                />
              </div>
            </motion.div>
          </Container>
        </motion.header>
    </div>
  )
}
