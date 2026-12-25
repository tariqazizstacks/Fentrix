import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { technologyGroups } from '@/data/technologies'
import { SectionHeading } from '@/components/SectionHeading'
import { cn } from '@/utils/cn'

export function Technologies() {
  const [active, setActive] = useState(technologyGroups[0].id)
  const group = technologyGroups.find((g) => g.id === active) ?? technologyGroups[0]
  return (
    <section id="technologies" className="section-pad">
      <div className="container-x">
        <SectionHeading title="Technologies we use" text="We choose tools to fit the problem. These are the ones we reach for most often." />
        <div role="tablist" aria-label="Technology categories" className="mb-8 flex flex-wrap gap-2">
          {technologyGroups.map((g) => (
            <button key={g.id} role="tab" aria-selected={g.id === active} onClick={() => setActive(g.id)}
              className={cn('chip !px-4 !py-2 !text-sm transition hover:!text-ember-soft', g.id === active && 'chip-active hover:!text-black')}>
              {g.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.ul key={group.id} role="tabpanel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {group.items.map((t) => (
              <li key={t} className="dual-border rounded-2xl bg-card px-5 py-6 text-center font-display font-medium transition hover:-translate-y-1 hover:text-ember-soft hover:shadow-ember">{t}</li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  )
}
