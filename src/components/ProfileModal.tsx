import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, X } from 'lucide-react'
import type { TeamMember } from '@/data/team'
import { SocialLinks } from './SocialLinks'
import { site } from '@/config/site'

export function ProfileModal({ member, onClose }: { member: TeamMember | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!member) return
    const prev = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [member, onClose])

  return (
    <AnimatePresence>
      {member && (
        <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="profile-name"
            initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="dual-border relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-card md:grid-cols-[0.9fr_1.1fr]">
            <button ref={closeRef} onClick={onClose} aria-label="Close profile"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-surface hover:text-ember-soft">
              <X size={18} />
            </button>
            <img src={member.photo} alt={`Portrait of ${member.name}`} className="h-64 w-full object-cover md:h-full" />
            <div className="p-8 md:p-10">
              <h3 id="profile-name" className="text-2xl font-semibold">{member.name}</h3>
              <p className="mt-1 font-medium text-brand">{member.designation}</p>
              <span className="chip mt-3">{member.department}</span>
              <p className="mt-6 text-muted">{member.bio}</p>
              {member.placeholder && <p className="mt-4 text-sm text-ember-soft">Placeholder profile — replace in src/data/team.ts.</p>}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <SocialLinks label={member.name} linkedin={member.linkedin} github={member.github} />
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Message for ${member.name}`)}`}
                  className="inline-flex items-center gap-2 text-sm text-muted hover:text-ember-soft"><Mail size={16} /> Contact via company email</a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
