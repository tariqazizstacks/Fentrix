import { useState } from 'react'
import { Quote } from 'lucide-react'
import { founder, founderIntro } from '@/data/team'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { SocialLinks } from '@/components/SocialLinks'
import { ProfileModal } from '@/components/ProfileModal'
import { TiltCard } from '@/components/TiltCard'
import { Button } from '@/components/Button'

export function Founder() {
  const [open, setOpen] = useState(false)
  return (
    <section id="founder" className="section-pad">
      <div className="container-x">
        <SectionHeading title="Founder & CEO" text="The person who set the direction for Fentrix Technologies." />
        <Reveal>
          <TiltCard max={3} className="dual-border overflow-hidden rounded-[2rem] bg-card">
            <div className="relative grid gap-0 md:grid-cols-[0.8fr_1.2fr]">
              <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ember/15 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-neon/10 blur-3xl" />
              <div className="relative aspect-[4/4.6] md:aspect-auto">
                <img src={founder.photo} alt={`Portrait of ${founder.name}, ${founder.designation}`} width={400} height={500} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-card" />
              </div>
              <div className="relative p-8 md:p-14">
                <span className="chip !bg-ember/15 !text-ember-soft">Founder</span>
                <h3 className="mt-4 text-4xl font-bold md:text-5xl">{founder.name}</h3>
                <p className="mt-1 text-lg font-medium text-brand">{founder.designation}, Fentrix Technologies</p>
                <p className="mt-6 text-lg text-muted">{founder.bio}</p>
                <div className="mt-6 flex gap-3 rounded-2xl bg-surface p-5">
                  <Quote className="mt-1 shrink-0 text-ember-soft" size={20} />
                  <p className="text-muted">{founderIntro}</p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <SocialLinks label={founder.name} linkedin={founder.linkedin} github={founder.github} />
                  <Button variant="ghost" onClick={() => setOpen(true)}>View full profile</Button>
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
      <ProfileModal member={open ? founder : null} onClose={() => setOpen(false)} />
    </section>
  )
}
