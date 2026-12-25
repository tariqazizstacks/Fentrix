import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projectCategories, projects, type ProjectCategory } from '@/data/projects'
import { SectionHeading } from '@/components/SectionHeading'
import { TiltCard } from '@/components/TiltCard'
import { cn } from '@/utils/cn'

export function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter])
  return (
    <section id="projects" className="section-pad bg-card/40">
      <div className="container-x">
        <SectionHeading title="Our projects" text="A selection of the work we do. Filter by discipline." />
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {(['All', ...projectCategories] as const).map((c) => (
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
              className={cn('chip !px-4 !py-2 !text-sm transition hover:!text-ember-soft', filter === c && 'chip-active hover:!text-black')}>
              {c}
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div layout key={p.id} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.3 }}>
                <TiltCard className="dual-border flex flex-col overflow-hidden rounded-3xl bg-card">
                  <img src={p.image} alt={`${p.title} project thumbnail`} width={640} height={400} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="chip !text-brand">{p.category}</span>
                      {p.sample && <span className="chip !text-ember-soft">Sample</span>}
                    </div>
                    <h3 className="text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted">{p.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold hover:text-ember-soft">
                        View project <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
