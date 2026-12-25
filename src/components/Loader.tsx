import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const KEY = 'fentrix-loaded'

export function Loader() {
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem(KEY) } catch { return true }
  })

  useEffect(() => {
    if (!show) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(() => {
      setShow(false)
      try { sessionStorage.setItem(KEY, '1') } catch { /* ignore */ }
    }, reduce ? 300 : 1600)
    return () => window.clearTimeout(t)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="loader" role="status" aria-label="Loading Fentrix Technologies" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[#050708]">
          <div className="flex flex-col items-center gap-8">
            <div className="relative grid h-28 w-28 place-items-center">
              <span className="absolute inset-0 rounded-full border border-neon/30" />
              <span className="absolute inset-0 rounded-full border-t-2 border-ember" style={{ animation: 'orbit 1.4s linear infinite' }} />
              <span className="absolute inset-3 rounded-full border-b-2 border-neon" style={{ animation: 'orbit 2s linear infinite reverse' }} />
              <img src="/images/logo-mark.svg" alt="" width={44} height={44} />
            </div>
            <div className="text-center">
              <p className="font-display text-xl font-semibold text-[#F5F7F7]">Fentrix Technologies</p>
              <div className="mx-auto mt-4 h-[3px] w-44 overflow-hidden rounded-full bg-[#141B1D]">
                <div className="h-full origin-left bg-gradient-to-r from-neon via-neon-bright to-ember" style={{ animation: 'load-bar 1.5s ease-out forwards' }} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
