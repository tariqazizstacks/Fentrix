import { Compass, Target } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { TiltCard } from '@/components/TiltCard'

const items = [
  { icon: Target, title: 'Our Mission', text: 'To design and build dependable technology that helps organisations work faster, safer and smarter.', accent: 'text-brand' },
  { icon: Compass, title: 'Our Vision', text: 'A future where intelligent systems are secure, understandable and available to every organisation, whatever its size.', accent: 'text-ember-soft' },
]

export function MissionVision() {
  return (
    <section id="mission" className="pb-24 md:pb-32">
      <div className="container-x grid gap-6 md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.1}>
            <TiltCard className="dual-border h-full rounded-3xl bg-card p-9 md:p-12">
              <it.icon className={it.accent} size={34} />
              <h2 className="mt-6 text-2xl font-semibold md:text-3xl">{it.title}</h2>
              <p className="mt-4 text-lg text-muted">{it.text}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
