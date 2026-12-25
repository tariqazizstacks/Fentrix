import { useEffect, useRef } from 'react'

/** Green cursor trail + ring. The ring turns orange over interactive elements. Disabled on touch / reduced motion. */
export function CustomCursor() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cv = canvas.current, rg = ring.current, w = wrap.current
    if (!fine || reduce || !cv || !rg || !w) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    w.style.display = 'block'
    document.documentElement.classList.add('custom-cursor')

    type P = { x: number; y: number; l: number; hot: boolean }
    const pts: P[] = []
    let hot = false, mx = -100, my = -100, rx = -100, ry = -100, raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = () => {
      cv.width = window.innerWidth * dpr; cv.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    size()

    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY
      hot = !!(e.target as Element | null)?.closest?.('a,button,[role="button"],summary,input,textarea,select,[data-cursor]')
      pts.push({ x: mx, y: my, l: 1, hot })
      if (pts.length > 60) pts.shift()
    }
    const onLeave = () => { mx = -100; my = -100 }

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i]
        p.l -= 0.04
        if (p.l <= 0) { pts.splice(i, 1); continue }
        ctx.beginPath()
        ctx.arc(p.x, p.y, 3.2 * p.l, 0, Math.PI * 2)
        ctx.shadowBlur = 12
        ctx.shadowColor = p.hot ? '#FF6B35' : '#00F078'
        ctx.fillStyle = p.hot ? `rgba(255,107,53,${p.l * 0.6})` : `rgba(0,240,120,${p.l * 0.6})`
        ctx.fill()
      }
      ctx.shadowBlur = 0
      rx += (mx - rx) * 0.22; ry += (my - ry) * 0.22
      const s = hot ? 2.2 : 1
      rg.style.transform = `translate(${rx - 14}px, ${ry - 14}px) scale(${s})`
      rg.style.borderColor = hot ? 'rgba(255,138,61,.9)' : 'rgba(57,255,136,.65)'
      rg.style.boxShadow = hot ? '0 0 16px rgba(255,107,53,.45)' : '0 0 12px rgba(0,240,120,.3)'
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', size)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', size)
      document.removeEventListener('pointerleave', onLeave)
      document.documentElement.classList.remove('custom-cursor')
      w.style.display = 'none'
    }
  }, [])

  return (
    <div ref={wrap} aria-hidden style={{ display: 'none' }}>
      <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-[90] h-full w-full" />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[91] h-7 w-7 rounded-full border transition-[border-color,box-shadow] duration-200" />
    </div>
  )
}
