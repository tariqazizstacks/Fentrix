import { useMemo, useState } from 'react'
import { Briefcase, MapPin } from 'lucide-react'
import { perks, positions, type Position } from '@/data/careers'
import { site } from '@/config/site'
import { SectionHeading } from '@/components/SectionHeading'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/Button'
import { TiltCard } from '@/components/TiltCard'
import { cn } from '@/utils/cn'

function applyHref(p?: Position) {
  if (p?.applyUrl) return p.applyUrl
  const subject = encodeURIComponent(p ? `Application: ${p.title}` : 'General application')
  return `mailto:${site.careersEmail}?subject=${subject}`
}

export function Careers() {
  const departments = useMemo(() => ['All', ...Array.from(new Set(positions.map((p) => p.department)))], [])
  const [dept, setDept] = useState('All')
  const list = positions.filter((p) => dept === 'All' || p.department === dept)

  return (
    <section id="careers" className="section-pad bg-card/40">
      <div className="container-x">
        <SectionHeading title="Join our team" text="We are always interested in talented people who care about quality. See open positions below or send a general application." />
        <div className="mb-16 grid gap-5 md:grid-cols-3">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="dual-border h-full rounded-2xl bg-card p-6"><h3 className="font-semibold">{p.title}</h3><p className="mt-2 text-sm text-muted">{p.text}</p></div>
            </Reveal>
          ))}
        </div>

        <h3 id="positions" className="mb-6 text-2xl font-semibold">Open positions</h3>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter positions by department">
          {departments.map((d) => (
            <button key={d} onClick={() => setDept(d)} aria-pressed={dept === d}
              className={cn('chip !px-4 !py-2 !text-sm transition hover:!text-ember-soft', dept === d && 'chip-active hover:!text-black')}>{d}</button>
          ))}
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {list.map((p) => (
            <TiltCard key={p.id} max={4} className="dual-border flex flex-col rounded-3xl bg-card p-7">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-xl font-semibold">{p.title}</h4>
                <span className={cn('chip shrink-0', p.open ? '!text-brand' : '!text-muted')}>{p.open ? 'Open' : 'Closed'}</span>
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5"><Briefcase size={14} />{p.department} · {p.type}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{p.location}</span>
              </p>
              <p className="mt-4 text-muted">{p.summary}</p>
              <ul className="mt-4 grid gap-1.5 text-sm text-muted">
                {p.requirements.map((r) => <li key={r} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />{r}</li>)}
              </ul>
              <div className="mt-6">
                {p.open
                  ? <Button href={applyHref(p)} external={!!p.applyUrl}>Apply now</Button>
                  : <Button variant="ghost" href={applyHref()}>Send a general application</Button>}
              </div>
            </TiltCard>
          ))}
        </div>
        {list.length === 0 && <p className="text-muted">No positions in this department right now.</p>}
        <p className="mt-10 text-center text-muted">Don’t see a fit? <a className="font-semibold text-brand hover:text-ember-soft" href={applyHref()}>Send us a general application</a>.</p>
      </div>
    </section>
  )
}
