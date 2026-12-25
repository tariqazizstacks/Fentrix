import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/config/site'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useScrollY } from '@/hooks/useScrollY'
import { cn } from '@/utils/cn'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { Button } from './Button'

const allIds = Array.from(new Set(navItems.flatMap((n) => [n.id, ...(n.group ?? [])])))

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const active = useScrollSpy(allIds, onHome)
  const y = useScrollY()

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  const isActive = (n: (typeof navItems)[number]) => onHome && (active === n.id || !!n.group?.includes(active))

  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 transition-colors duration-300', y > 24 || open ? 'bg-bg/80 backdrop-blur-xl' : 'bg-transparent')}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)', borderBottom: y > 24 ? '1px solid rgb(var(--line) / 0.07)' : '1px solid transparent' }}>
      <nav className="container-x flex h-[68px] items-center justify-between" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.filter((n) => n.primary).map((n) => (
            <li key={n.id}>
              <Link to={`/#${n.id}`}
                className={cn('rounded-full px-3.5 py-2 text-sm font-medium transition hover:text-ember-soft', isActive(n) ? 'text-brand' : 'text-muted')}
                aria-current={isActive(n) ? 'true' : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button to="/#contact" className="hidden !px-5 !py-2.5 sm:inline-flex">Get in touch</Button>
          <button className="grid h-10 w-10 place-items-center rounded-full bg-surface lg:hidden" onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }} className="fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto bg-bg/95 backdrop-blur-xl lg:hidden">
            <ul className="container-x grid gap-1 py-6">
              {navItems.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.025 }}>
                  <Link to={`/#${n.id}`} onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium hover:bg-surface hover:text-ember-soft">
                    {n.label}<span className="text-brand">→</span>
                  </Link>
                </motion.li>
              ))}
              <li className="pt-4"><Button to="/#contact" className="w-full">Get in touch</Button></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
