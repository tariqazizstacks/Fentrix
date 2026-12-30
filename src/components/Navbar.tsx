
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/config/site'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useScrollY } from '@/hooks/useScrollY'
import { cn } from '@/utils/cn'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { Button } from './Button'

const allIds = Array.from(
  new Set(navItems.flatMap((n) => [n.id, ...(n.group ?? [])]))
)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const active = useScrollSpy(allIds, onHome)
  const y = useScrollY()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Lock page scrolling while the mobile menu is open.
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  const isActive = (n: (typeof navItems)[number]) =>
    onHome && (active === n.id || !!n.group?.includes(active))

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[100] transition-colors duration-300',
        y > 24 || open ? 'bg-bg/95 backdrop-blur-xl' : 'bg-transparent'
      )}
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        borderBottom:
          y > 24
            ? '1px solid rgb(var(--line) / 0.07)'
            : '1px solid transparent',
      }}
    >
      <nav
        className="container-x flex h-[68px] items-center justify-between"
        aria-label="Main"
      >
        <Logo />

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.filter((n) => n.primary).map((n) => (
            <li key={n.id}>
              <Link
                to={`/#${n.id}`}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm font-medium transition hover:text-ember-soft',
                  isActive(n) ? 'text-brand' : 'text-muted'
                )}
                aria-current={isActive(n) ? 'true' : undefined}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button
            to="/#contact"
            className="hidden !px-5 !py-2.5 sm:inline-flex"
          >
            Get in touch
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="relative z-[102] grid h-10 w-10 touch-manipulation place-items-center rounded-full bg-surface"
            onClick={() => setOpen((previous) => !previous)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation — no animation */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 z-[101] overflow-y-auto bg-bg"
          style={{
            top: 'calc(68px + env(safe-area-inset-top, 0px))',
            overscrollBehavior: 'contain',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <nav aria-label="Mobile navigation">
            <ul className="container-x grid gap-1 py-6">
              {navItems.map((n) => (
                <li key={n.id}>
                  <Link
                    to={`/#${n.id}`}
                    onClick={closeMenu}
                    className="flex min-h-12 items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium text-fg hover:bg-surface hover:text-ember-soft"
                  >
                    {n.label}
                    <span className="text-brand">→</span>
                  </Link>
                </li>
              ))}

              <li className="pt-4">
                <Button
                  to="/#contact"
                  onClick={closeMenu}
                  className="w-full"
                >
                  Get in touch
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
