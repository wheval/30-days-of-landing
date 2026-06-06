import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'

type FanCard = {
  id: string
  label: string
  gradient: string
  image?: string
}

const FAN_CARDS: FanCard[] = [
  {
    id: 'hoops',
    label: 'Court Energy',
    gradient: 'from-orange-500 via-rose-600 to-amber-700',
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=560&fit=crop',
  },
  {
    id: 'player',
    label: 'Motion Study',
    gradient: 'from-violet-600 via-fuchsia-600 to-purple-900',
    image:
      'https://images.unsplash.com/photo-1574623452334-1e0ac0212c64?w=400&h=560&fit=crop',
  },
  {
    id: 'hero',
    label: 'Hero Frame',
    gradient: 'from-sky-400 via-blue-600 to-indigo-900',
    image:
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=560&fit=crop',
  },
  {
    id: 'bloom',
    label: 'Soft Bloom',
    gradient: 'from-pink-300 via-rose-400 to-orange-300',
    image:
      'https://images.unsplash.com/photo-1490750967868-88d49826c750?w=400&h=560&fit=crop',
  },
  {
    id: 'type',
    label: 'Type Motion',
    gradient: 'from-lime-300 via-emerald-500 to-teal-800',
  },
  {
    id: 'character',
    label: '3D Character',
    gradient: 'from-cyan-400 via-blue-500 to-slate-900',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=560&fit=crop',
  },
  {
    id: 'edge',
    label: 'Edge Frame',
    gradient: 'from-amber-400 via-orange-500 to-red-800',
    image:
      'https://images.unsplash.com/photo-1519861537503-843d3adad949?w=400&h=560&fit=crop',
  },
]

const CENTER = Math.floor(FAN_CARDS.length / 2)

function getFanTransform(index: number) {
  const offset = index - CENTER
  const rotateY = offset * 14
  const translateX = offset * 52
  const translateZ = -Math.abs(offset) * 28
  const scale = 1 - Math.abs(offset) * 0.06

  return { rotateY, translateX, translateZ, scale, zIndex: 20 - Math.abs(offset) }
}

type FanCardItemProps = {
  card: FanCard
  index: number
  reducedMotion: boolean
}

function FanCardItem({ card, index, reducedMotion }: FanCardItemProps) {
  const { rotateY, translateX, translateZ, scale, zIndex } =
    getFanTransform(index)

  return (
    <motion.article
      className={cn(
        'absolute left-1/2 bottom-0 h-[min(52vw,22rem)] w-[min(38vw,11rem)] origin-bottom overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:h-[min(48vw,24rem)] sm:w-[min(32vw,12rem)]',
      )}
      style={{
        zIndex,
        transformStyle: 'preserve-3d',
      }}
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 80,
              rotateY: 0,
              x: '-50%',
              scale: 0.85,
            }
      }
      whileInView={
        reducedMotion
          ? undefined
          : {
              opacity: 1,
              y: 0,
              rotateY,
              x: `calc(-50% + ${translateX}px)`,
              scale,
              z: translateZ,
            }
      }
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.7,
        delay: 0.08 + Math.abs(index - CENTER) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {card.image ? (
        <img
          src={card.image}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div
          className={cn(
            'flex h-full w-full items-end bg-gradient-to-br p-4',
            card.gradient,
          )}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-white/90">
            {card.label}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
    </motion.article>
  )
}

export function CardFan() {
  const reducedMotion = usePrefersReducedMotion()
  const sceneRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start end', 'end start'],
  })

  const fanSpread = useTransform(scrollYProgress, [0.15, 0.55], [0.6, 1])

  return (
    <div
      ref={sceneRef}
      className="relative mx-auto mt-16 w-full max-w-6xl px-4 sm:mt-20"
    >
      <motion.div
        className="relative mx-auto h-[min(58vw,28rem)] w-full max-w-5xl sm:h-[26rem]"
        style={
          reducedMotion
            ? undefined
            : {
                perspective: 1400,
                scale: fanSpread,
              }
        }
      >
        <div
          className="relative h-full w-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {FAN_CARDS.map((card, index) => (
            <FanCardItem
              key={card.id}
              card={card}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
