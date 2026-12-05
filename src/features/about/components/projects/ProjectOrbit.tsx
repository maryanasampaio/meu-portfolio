import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/features/about/models/ProjectsModels'
import { splitProjectName } from '@/features/about/utils/projectNames'
import { ProjectCover } from './ProjectCover'

const MIN_CARDS = 7
/** Velocidade do giro contínuo: quantos milissegundos leva para andar um card */
const MS_PER_CARD = 4500
/** Quão rápido o carrossel alcança o card escolhido ao navegar manualmente (0–1 por frame a 60fps) */
const SNAP_EASE = 0.12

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

/** Distância (com sinal) do card i até a posição atual, no intervalo (-n/2, n/2] */
function wrapOffset(i: number, pos: number, n: number) {
  let offset = (((i - pos) % n) + n) % n
  if (offset > n / 2) offset -= n
  return offset
}

interface ProjectOrbitProps {
  projects: Project[]
  /** Clique no card central: abre os detalhes do projeto */
  onSelect: (project: Project) => void
}

/**
 * Carrossel 3D curvo: os cards giram em arco sem parar, devagar, e o do centro fica em destaque com brilho verde.
 * Só para pelo botão de pausa (ou se o usuário preferir movimento reduzido).
 */
export function ProjectOrbit({ projects, onSelect }: ProjectOrbitProps) {
  const spacing = useSpacing()
  const [pos, setPos] = useState(0)
  const posRef = useRef(0)
  /** Destino de uma navegação manual; enquanto existir, o giro automático espera chegar lá */
  const targetRef = useRef<number | null>(null)
  const dragStart = useRef<number | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // Repete os projetos para o arco ficar cheio
  const items: Project[] = []
  while (projects.length > 0 && items.length < MIN_CARDS) items.push(...projects)
  const n = items.length

  const goTo = (target: number) => {
    targetRef.current = target
  }
  const spin = (dir: number) => goTo(Math.round(targetRef.current ?? posRef.current) + dir)

  // Fora da tela não há o que animar
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || n < 2) return
    let frame = 0
    let last: number | null = null
    const tick = (now: number) => {
      const dt = last === null ? 0 : Math.min(now - last, 100)
      last = now
      const target = targetRef.current
      let next = posRef.current
      if (target !== null) {
        const diff = target - next
        if (Math.abs(diff) < 0.002) {
          next = target
          targetRef.current = null
        } else {
          next += diff * (1 - Math.pow(1 - SNAP_EASE, dt / 16.67))
        }
      } else if (playing) {
        next += dt / MS_PER_CARD
      }
      if (next !== posRef.current) {
        posRef.current = next
        setPos(next)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible, playing, n])

  if (n === 0) return null

  const centerIndex = ((Math.round(pos) % n) + n) % n
  const current = items[centerIndex]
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
            const offset = wrapOffset(i, pos, n)
            const dist = Math.abs(offset)
            const isCenter = i === centerIndex
            return (
              <button
                key={i}
                type="button"
                tabIndex={isCenter ? 0 : -1}
                aria-hidden={!isCenter}
                aria-label={isCenter ? `Ver detalhes de ${splitProjectName(project).title}` : undefined}
                onClick={() => (isCenter ? onSelect(project) : goTo(posRef.current + wrapOffset(i, posRef.current, n)))}
                style={{
                  transform: `translateX(${offset * spacing}px) translateZ(${-dist * dist * 45}px) rotateY(${-offset * 14}deg) scale(${1 - dist * 0.06})`,
                  zIndex: Math.round(100 - dist * 10),
                  // some suavemente nas pontas, onde o card dá a volta para o outro lado
                  opacity: Math.min(1, Math.max(0, 3.4 - dist)),
                }}
                className={cn(
                  'absolute top-1/2 left-1/2 -mt-[130px] -ml-[95px] h-[260px] w-[190px] overflow-hidden rounded-2xl bg-card transition-[filter,box-shadow] duration-700 sm:-mt-[160px] sm:-ml-[120px] sm:h-[320px] sm:w-[240px]',
                  isCenter ? 'glow-lime' : 'cursor-pointer grayscale-[85%] contrast-125 hover:grayscale-0',
                )}
              >
                <ProjectCover project={project} className="object-[left_top]" />
                <span
                  className={cn(
                    'absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 pt-12 text-left transition-opacity duration-500',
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
        {/* enquanto gira sozinho não anuncia cada troca, para não sobrecarregar leitores de tela */}
        <p aria-live={playing ? 'off' : 'polite'} className="w-56 truncate text-center text-sm text-muted-foreground">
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
