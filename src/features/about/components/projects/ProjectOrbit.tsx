import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/features/about/models/ProjectsModels'
import { splitProjectName } from '@/features/about/utils/projectNames'
import { ProjectCover } from './ProjectCover'

const MIN_CARDS = 7
/** Tempo de cada projeto em destaque quando o carrossel anda sozinho */
const AUTOPLAY_MS = 3500

/** Espaçamento entre os cards conforme a largura da tela */
function useSpacing() {
  const get = () => Math.min(255, Math.max(150, window.innerWidth * 0.19))
  const [spacing, setSpacing] = useState(get)
  useEffect(() => {
    const onResize = () => setSpacing(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return spacing
}

interface ProjectOrbitProps {
  projects: Project[]
  /** Clique no card central: abre os detalhes do projeto */
  onSelect: (project: Project) => void
}

/** Carrossel 3D curvo: os cards giram em arco, o do centro fica em destaque com brilho verde. */
export function ProjectOrbit({ projects, onSelect }: ProjectOrbitProps) {
  const spacing = useSpacing()
  const [center, setCenter] = useState(0)
  const dragStart = useRef<number | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  // anda sozinho, pausando com o mouse em cima/foco, fora da tela ou pelo botão de pausa
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(true)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // Repete os projetos para o arco ficar cheio
  const items: Project[] = []
  while (projects.length > 0 && items.length < MIN_CARDS) items.push(...projects)
  const n = items.length

  const spin = (dir: number) => setCenter((c) => (c + dir + n) % n)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Reinicia a contagem a cada troca, então navegar manualmente não causa um "pulo" logo em seguida
  useEffect(() => {
    if (!playing || hovered || !visible || n < 2) return
    const timer = window.setTimeout(() => setCenter((c) => (c + 1) % n), AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [center, playing, hovered, visible, n])

  if (n === 0) return null

  const current = items[center]
  const { title, subtitle } = splitProjectName(current)

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Projetos em destaque"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') spin(1)
        if (e.key === 'ArrowLeft') spin(-1)
      }}
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="outline-none"
    >
      <div
        className="relative h-[340px] touch-pan-y select-none [perspective:1300px] sm:h-[440px]"
        onPointerDown={(e) => (dragStart.current = e.clientX)}
        onPointerUp={(e) => {
          if (dragStart.current === null) return
          const dx = e.clientX - dragStart.current
          dragStart.current = null
          if (Math.abs(dx) > 40) spin(dx < 0 ? 1 : -1)
        }}
      >
        <div aria-hidden className="absolute top-1/2 left-1/2 h-[360px] w-[560px] max-w-full -translate-1/2 rounded-full bg-lime/20 blur-[80px]" />
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {items.map((project, i) => {
            let offset = i - center
            if (offset > n / 2) offset -= n
            if (offset < -n / 2) offset += n
            const dist = Math.abs(offset)
            const isCenter = offset === 0
            return (
              <button
                key={i}
                type="button"
                tabIndex={isCenter ? 0 : -1}
                aria-hidden={!isCenter}
                aria-label={isCenter ? `Ver detalhes de ${splitProjectName(project).title}` : undefined}
                onClick={() => (isCenter ? onSelect(project) : setCenter(i))}
                style={{
                  transform: `translateX(${offset * spacing}px) translateZ(${-dist * dist * 45}px) rotateY(${-offset * 14}deg) scale(${1 - dist * 0.06})`,
                  zIndex: 10 - dist,
                  opacity: dist > 3 ? 0 : 1,
                }}
                className={cn(
                  'absolute top-1/2 left-1/2 -mt-[130px] -ml-[95px] h-[260px] w-[190px] overflow-hidden rounded-2xl bg-card transition-[transform,opacity,filter,box-shadow] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] sm:-mt-[160px] sm:-ml-[120px] sm:h-[320px] sm:w-[240px]',
                  isCenter ? 'glow-lime' : 'cursor-pointer grayscale-[85%] contrast-125 hover:grayscale-0',
                )}
              >
                <ProjectCover project={project} className="object-[left_top]" />
                <span
                  className={cn(
                    'absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 pt-12 text-left transition-opacity',
                    isCenter ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  <span className="block text-base font-semibold">{splitProjectName(project).title}</span>
                  <span className="text-xs text-lime">ver projeto ↓</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" onClick={() => spin(-1)} aria-label="Projeto anterior" className="grid size-11 place-items-center rounded-full border border-input bg-card hover:border-lime hover:text-lime">
          <ArrowLeft className="size-4" />
        </button>
        <p aria-live="polite" className="w-56 truncate text-center text-sm text-muted-foreground">
          <span className="text-foreground">{title}</span>
          {subtitle && <> · {subtitle}</>}
        </p>
        <button type="button" onClick={() => spin(1)} aria-label="Próximo projeto" className="grid size-11 place-items-center rounded-full border border-input bg-card hover:border-lime hover:text-lime">
          <ArrowRight className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pausar carrossel' : 'Reproduzir carrossel'}
          className="grid size-11 place-items-center rounded-full text-muted-foreground hover:text-lime"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      </div>
    </div>
  )
}
