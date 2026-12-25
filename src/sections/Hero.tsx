import { lazy, Suspense, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/Button'
import { ErrorBoundary } from '@/components/ErrorBoundary'

const HeroScene = lazy(() => import('@/components/three/HeroScene'))

const poster = <img src="/images/hero/hero-visual.svg" alt="Abstract green and orange technology visual" className="h-full w-full object-contain" />

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  function onMove(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current
    if (!el || reduce) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section id="home" ref={ref} onPointerMove={onMove} className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div aria-hidden className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(520px circle at var(--mx,70%) var(--my,40%), rgba(0,240,120,.12), transparent 65%), radial-gradient(40% 35% at 92% 80%, rgba(255,107,53,.10), transparent 70%)' }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.06]"
        style={{ backgroundImage: 'linear-gradient(rgb(var(--line)) 1px,transparent 1px),linear-gradient(90deg,rgb(var(--line)) 1px,transparent 1px)', backgroundSize: '56px 56px', maskImage: 'radial-gradient(70% 60% at 60% 40%,#000,transparent)', WebkitMaskImage: 'radial-gradient(70% 60% at 60% 40%,#000,transparent)' }} />

      <div className="container-x relative z-10 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.5 }}
            className="text-[2.6rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Technology engineered for <span className="bg-gradient-to-r from-neon to-neon-bright bg-clip-text text-transparent">what comes next.</span>
          </motion.h1>
          <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.65 }}
            className="mt-6 max-w-xl text-lg text-muted md:text-xl">
            Fentrix Technologies builds AI, software, security and cloud systems for organisations that need dependable engineering.
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.8 }}
            className="mt-9 flex flex-wrap gap-4">
            <Button to="/#services">Explore services <ArrowRight size={18} /></Button>
            <Button to="/#founder" variant="ghost">Meet the team</Button>
          </motion.div>
        </div>
        <div className="relative h-[340px] sm:h-[440px] lg:h-[600px]">
          <ErrorBoundary fallback={poster}>
            <Suspense fallback={poster}><HeroScene /></Suspense>
          </ErrorBoundary>
        </div>
      </div>
    </section>
  )
}
