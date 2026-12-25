import { useEffect, useState } from 'react'

export function useScrollSpy(ids: string[], enabled: boolean) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!enabled) { setActive(''); return }
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids.join('|'), enabled])
  return active
}
