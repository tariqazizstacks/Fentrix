import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useScrollY } from '@/hooks/useScrollY'

export function BackToTop() {
  const y = useScrollY()
  return (
    <AnimatePresence>
      {y > 700 && (
        <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-neon text-black shadow-neon transition hover:bg-ember hover:shadow-ember">
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
