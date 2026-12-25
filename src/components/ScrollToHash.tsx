import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToHash() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!hash) { window.scrollTo({ top: 0, behavior: 'auto' }); return }
    const id = decodeURIComponent(hash.slice(1))
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }, pathname === '/' ? 40 : 160)
    return () => window.clearTimeout(t)
  }, [pathname, hash, key])
  return null
}
