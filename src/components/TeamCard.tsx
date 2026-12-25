import { ArrowUpRight } from 'lucide-react'
import type { TeamMember } from '@/data/team'
import { TiltCard } from './TiltCard'
import { SocialLinks } from './SocialLinks'

export function TeamCard({ member, onView }: { member: TeamMember; onView: (m: TeamMember) => void }) {
  return (
    <TiltCard className="dual-border overflow-hidden rounded-3xl bg-card">
      <div className="relative aspect-[4/4.4] overflow-hidden">
        <img src={member.photo} alt={`Portrait of ${member.name}`} loading="lazy" width={400} height={440}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        {member.placeholder && <span className="chip absolute left-3 top-3 !bg-black/60 !text-ember-soft backdrop-blur">Placeholder</span>}
      </div>
      <div className="relative p-6 pt-2" style={{ transform: 'translateZ(24px)' }}>
        <h3 className="text-lg font-semibold">{member.name}</h3>
        <p className="text-sm font-medium text-brand">{member.designation}</p>
        <p className="mt-1 text-xs text-muted">{member.department}</p>
        <p className="mt-3 line-clamp-2 text-sm text-muted">{member.bio}</p>
        <div className="mt-5 flex items-center justify-between">
          <SocialLinks label={member.name} linkedin={member.linkedin} github={member.github} />
          <button onClick={() => onView(member)} aria-label={`View profile of ${member.name}, ${member.designation}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-fg transition hover:text-ember-soft">
            View profile <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </TiltCard>
  )
}
