import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { services } from '@/data/services'
import { SectionHeading } from '@/components/SectionHeading'
import { TiltCard } from '@/components/TiltCard'
import { Reveal } from '@/components/Reveal'

export function Services() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <section id="services" className="section-pad bg-card/40">
      <div className="container-x">
        <SectionHeading title="Our services" text="End-to-end engineering and design, from the first model or interface to the infrastructure it runs on." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const isOpen = open === s.id
            return (
              <Reveal key={s.id} delay={(i % 4) * 0.06}>
                <TiltCard className="dual-border flex flex-col overflow-hidden rounded-3xl bg-card">
                  <img src={s.image} alt={`${s.title} illustration`} width={640} height={400} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-surface text-brand transition group-hover:text-ember-soft group-hover:shadow-ember"><s.icon size={20} /></span>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted">{s.summary}</p>
                    <button onClick={() => setOpen(isOpen ? null : s.id)} aria-expanded={isOpen} aria-controls={`svc-${s.id}`}
                      className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold hover:text-ember-soft">
                      {isOpen ? 'Hide details' : 'What’s included'}
                      <ChevronDown size={16} className={isOpen ? 'rotate-180 transition' : 'transition'} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul id={`svc-${s.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="mt-3 grid gap-2 overflow-hidden text-sm text-muted">
                          {s.details.map((d) => (<li key={d} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-brand" />{d}</li>))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
