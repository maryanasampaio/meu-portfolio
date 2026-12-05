import { cn } from '@/lib/utils'
import type { Project } from '@/features/about/models/ProjectsModels'
import { splitProjectName } from '@/features/about/utils/projectNames'

/** Capa do projeto: imagem de capa/print, ou uma capa gerada com o nome e as rotas da API. */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const image = project.coverUrl ?? project.imageUrl

  if (image) {
    return <img src={image} alt="" loading="lazy" draggable={false} className={cn('size-full object-cover', className)} />
  }

  return (
    <div className={cn('relative grid size-full place-items-center overflow-hidden bg-[#0d1405]', className)}>
      <div aria-hidden className="absolute inset-0 space-y-2 p-5 font-pixel text-xs font-bold text-lime/20">
        {[...(project.endpoints ?? []), ...(project.endpoints ?? [])].map((endpoint, i) => (
          <p key={i} className="truncate">
            {endpoint}
          </p>
        ))}
      </div>
      <p className="relative px-4 text-center font-pixel text-3xl leading-none font-black text-lime">
        {splitProjectName(project).title}
      </p>
    </div>
  )
}
