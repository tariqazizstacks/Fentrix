import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { categoryLabels, teamMembers, type TeamCategory, type TeamMember } from '@/data/team'
import { SectionHeading } from '@/components/SectionHeading'
import { TeamCard } from '@/components/TeamCard'
import { ProfileModal } from '@/components/ProfileModal'
import { cn } from '@/utils/cn'

const tabs: TeamCategory[] = ['technical', 'creative', 'general']

export function Members() {
  // const [tab, setTab] = useState<TeamCategory>('technical')
  // const [selected, setSelected] = useState<TeamMember | null>(null)
  // const close = useCallback(() => setSelected(null), [])
  // const list = teamMembers.filter((m) => m.category === tab)
  // return (
  //   <section id="members" className="section-pad">
  //     <div className="container-x">
  //       <SectionHeading title="Team members" text="Engineers, designers and specialists who build what we deliver." />
  //       <div role="tablist" aria-label="Team categories" className="mb-10 flex flex-wrap gap-2">
  //         {tabs.map((t) => (
  //           <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
  //             className={cn('chip !px-4 !py-2 !text-sm transition hover:!text-ember-soft', tab === t && 'chip-active hover:!text-black')}>
  //             {categoryLabels[t]} ({teamMembers.filter((m) => m.category === t).length})
  //           </button>
  //         ))}
  //       </div>
  //       <AnimatePresence mode="wait">
  //         <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
  //           className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
  //           {list.map((m) => <TeamCard key={m.id} member={m} onView={setSelected} />)}
  //         </motion.div>
  //       </AnimatePresence>
  //     </div>
  //     <ProfileModal member={selected} onClose={close} />
  //   </section>
  // )
}
