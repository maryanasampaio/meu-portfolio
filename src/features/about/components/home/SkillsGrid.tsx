import { Code2, Database, Layers, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/core/components/Reveal'
import type { Skill, SkillIcon } from '@/features/about/models/HomeModels'

const ICONS: Record<SkillIcon, LucideIcon> = { Code2, Layers, Database }

export function SkillsGrid({ skills }: { skills: Skill[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {skills.map((skill, i) => {
        const Icon = ICONS[skill.icon] ?? Code2
        return (
          <Reveal key={skill.title} delay={i * 100} className="h-full">
            <article className="group relative h-full overflow-hidden rounded-xl border bg-card/60 p-6 backdrop-blur transition-colors hover:border-primary/40">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground">{skill.description}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {skill.technologies.map((tech) => (
                  <li key={tech} className="rounded-md border bg-background/60 px-2 py-1 font-mono text-xs text-muted-foreground">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}
