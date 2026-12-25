import { Cpu, Eye, Lock, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'

const values = [
  { icon: Cpu, title: 'Engineering first', text: 'Clean architecture, tests and documentation on every project.' },
  { icon: Lock, title: 'Secure by default', text: 'Security considered from the first design decision.' },
  { icon: Eye, title: 'Clear communication', text: 'Plain-language updates and no hidden complexity.' },
  { icon: Sparkles, title: 'Craft', text: 'Attention to detail in code, design and delivery.' },
]

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="dual-border overflow-hidden rounded-3xl bg-card">
            <img src="/images/about/about-main.svg" alt="Illustration of connected systems and data flows" width={640} height={480} loading="lazy" className="w-full" />
          </div>
          <div className="dual-border absolute -bottom-8 -right-3 hidden w-1/2 overflow-hidden rounded-2xl bg-card shadow-2xl md:block">
            <img src="/images/about/about-secondary.svg" alt="Illustration of a secure cloud architecture" width={400} height={300} loading="lazy" className="w-full" />
          </div>
        </Reveal>
        <div>
          <SectionHeading title="About Fentrix" text="Fentrix Technologies is a technology company that designs and builds AI, software, cybersecurity, data and cloud systems. We combine engineering depth with design clarity, so the things we build are dependable to run and straightforward to use." />
          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface text-brand"><v.icon size={20} /></span>
                  <div><h3 className="font-semibold">{v.title}</h3><p className="text-sm text-muted">{v.text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
