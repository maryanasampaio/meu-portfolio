import { ArrowUpRight, FileText, Github, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project, ProjectCategory } from '@/features/about/models/ProjectsModels'

const CATEGORY_STYLES: Record<ProjectCategory, string> = {
  Fullstack: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 ring-violet-500/30',
  Frontend: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 ring-sky-500/30',
  Backend: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 ring-emerald-500/30',
  Mobile: 'bg-orange-500/15 text-orange-600 dark:text-orange-300 ring-orange-500/30',
}

const METHOD_STYLES: Record<string, string> = {
  GET: 'text-emerald-400',
  POST: 'text-sky-400',
  PUT: 'text-amber-400',
  PATCH: 'text-amber-400',
  DELETE: 'text-rose-400',
}

function ProjectMedia({ project }: { project: Project }) {
  if (project.videoUrl) {
    return (
      <video controls preload="metadata" playsInline poster={project.imageUrl} className="size-full bg-black object-cover">
        <source src={project.videoUrl} type="video/mp4" />
        Seu navegador não suporta vídeos.
      </video>
    )
  }

  if (project.imageUrl) {
    return (
      <div className="grid size-full place-items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5">
        <img
          src={project.imageUrl}
          alt={`Captura de tela do projeto ${project.name}`}
          loading="lazy"
          className="max-h-full max-w-full rounded-lg object-contain shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    )
  }

  // Sem mídia: mostra os endpoints da API num "terminal"
  return (
    <div className="flex size-full flex-col bg-[#0a0f1c] font-mono text-xs">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span className="size-2.5 rounded-full bg-rose-400/70" />
        <span className="size-2.5 rounded-full bg-amber-400/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 text-[11px] text-slate-500">api — endpoints</span>
      </div>
      <ul className="flex flex-1 flex-col justify-center gap-2.5 px-5 py-4">
        {(project.endpoints ?? ['REST API']).map((endpoint) => {
          const [method, ...path] = endpoint.trim().split(/\s+/)
          return (
            <li key={endpoint} className="flex gap-3 truncate">
              <span className={cn('w-10 shrink-0 font-semibold', METHOD_STYLES[method] ?? 'text-slate-400')}>{method}</span>
              <span className="truncate text-slate-300">{path.join(' ')}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function ProjectCard({ project }: Readonly<{ project: Project }>) {
  const links = [
    project.github && { href: project.github, label: 'Código', icon: Github },
    project.demo && { href: project.demo, label: 'Ver online', icon: ArrowUpRight },
    project.docs && { href: project.docs, label: 'Docs', icon: FileText },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Github }[]

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card/70 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
      <div className="relative aspect-video w-full overflow-hidden border-b">
        <ProjectMedia project={project} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset', CATEGORY_STYLES[project.category])}>
            {project.category}
          </span>
          {project.isGroupParticipation && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-amber-500/30 ring-inset dark:text-amber-300">
              <Users className="size-3" />
              Em equipe
            </span>
          )}
        </div>

        <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologias">
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-md border bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {tech}
            </li>
          ))}
        </ul>

        {links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {links.map(({ href, label, icon: Icon }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  i === 0
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border bg-background/60 hover:bg-accent',
                )}
              >
                <Icon className="size-4" />
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
