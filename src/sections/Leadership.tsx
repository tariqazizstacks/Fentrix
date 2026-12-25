import { useCallback, useState } from 'react'
import { categoryLabels, teamMembers, type TeamCategory, type TeamMember } from '@/data/team'
import { SectionHeading } from '@/components/SectionHeading'
import { TeamCard } from '@/components/TeamCard'
import { ProfileModal } from '@/components/ProfileModal'
import { Reveal } from '@/components/Reveal'

const groups: TeamCategory[] = [
  'executive',
  'lead',
  'manager',
  // 'technical',
  // 'creative',
  // 'general',
  'ai',
  'web',
  'cybersecurity',
  'uiux',
  // 'software',
]
export function Leadership() {
  const [selected, setSelected] = useState<TeamMember | null>(null)
  const close = useCallback(() => setSelected(null), [])
  return (
    <section id="leadership" className="section-pad bg-card/40">
      <div className="container-x">
        <SectionHeading title="Team leadership" text="The executives and department leads who guide our work." />
        {groups.map((g) => (
          <div key={g} className="mb-14 last:mb-0">
            <h3 className="mb-6 text-xl font-semibold">{categoryLabels[g]}</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.filter((m) => m.category === g).map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 0.06}><TeamCard member={m} onView={setSelected} /></Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
      <ProfileModal member={selected} onClose={close} />
    </section>
  )
}
