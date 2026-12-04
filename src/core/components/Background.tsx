import { useEffect, useRef } from 'react'

/** Fundo decorativo: grade sutil, brilhos fixos e um holofote que segue o cursor. */
export function Background() {
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = spotlightRef.current
    if (!el) return
    const onMove = (e: PointerEvent) => {
      el.style.setProperty('--x', `${e.clientX}px`)
      el.style.setProperty('--y', `${e.clientY}px`)
      el.style.opacity = '1'
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
      <div className="absolute top-[40%] -right-40 h-[420px] w-[420px] rounded-full bg-highlight/10 blur-[120px]" />
      <div
        ref={spotlightRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{ background: 'radial-gradient(600px circle at var(--x, 50%) var(--y, 0px), var(--glow), transparent 70%)' }}
      />
    </div>
  )
}
