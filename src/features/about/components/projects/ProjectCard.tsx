import { ArrowUpRight, FileText, Github, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/features/about/models/ProjectsModels'
import { projectAnchorId } from '@/features/about/utils/projectNames'
import { ProjectCover } from './ProjectCover'

function ProjectMedia({ project }: { project: Project }) {
  if (project.videoUrl) {
    return (
      <video controls preload="none" playsInline poster={project.coverUrl ?? project.imageUrl} className="size-full bg-black object-cover">
        <source src={project.videoUrl} type="video/mp4" />
        Seu navegador não suporta vídeos.
      </video>
    )
  }
  return <ProjectCover project={project} className="object-[left_top] transition-transform duration-700 group-hover:scale-105" />
}

export function ProjectCard({ project }: Readonly<{ project: Project }>) {
  const links = [
    project.github && { href: project.github, label: 'Código', icon: Github },
    project.demo && { href: project.demo, label: 'Ver online', icon: ArrowUpRight },
    project.docs && { href: project.docs, label: 'Docs', icon: FileText },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Github }[]

  return (
    <article
      id={projectAnchorId(project)}
      className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-500 hover:border-lime/40 hover:shadow-[0_0_50px_-10px] hover:shadow-lime/25"
    >
      <div className="aspect-video overflow-hidden border-b">
        <ProjectMedia project={project} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-lime/30 px-2.5 py-0.5 text-lime">{project.category}</span>
          {project.isGroupParticipation && (
            <span className="inline-flex items-center gap-1 rounded-full border border-input px-2.5 py-0.5 text-muted-foreground">
              <Users className="size-3" /> Em equipe
            </span>
          )}
        </div>
        <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-2 line-clamp-4 text-sm leading-relaxed font-light text-muted-foreground">{project.description}</p>
        <p className="mt-4 text-xs text-muted-foreground">{project.technologies.join(' · ')}</p>
        {links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {links.map(({ href, label, icon: Icon }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors',
                  i === 0 ? 'bg-lime font-medium text-lime-foreground hover:bg-lime/85' : 'border border-input hover:border-lime hover:text-lime',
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
