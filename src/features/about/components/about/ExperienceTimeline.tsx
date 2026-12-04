import { MapPin } from 'lucide-react'
import { Reveal } from '@/core/components/Reveal'
import { cn } from '@/lib/utils'
import type { Experience } from '@/features/about/models/ExperienceModels'

export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  return (
    <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
      {experiences.map((exp, i) => (
        <li key={`${exp.company}-${exp.period}`} className="relative">
          <span
            aria-hidden
            className={cn(
              'absolute top-7 -left-[29px] size-2.5 rounded-full ring-4 ring-background sm:-left-[37px]',
              exp.current ? 'bg-primary' : 'bg-muted-foreground/40',
            )}
          >
            {exp.current && <span className="animate-ping-soft absolute inset-0 rounded-full bg-primary" />}
          </span>

          <Reveal delay={i * 80}>
            <article className="rounded-xl border bg-card/60 p-6 backdrop-blur transition-colors hover:border-primary/30">
              <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{exp.role}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{exp.company}</span>
                    <span aria-hidden>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {exp.location}
                    </span>
                  </p>
                </div>
                <span
                  className={cn(
                    'shrink-0 self-start rounded-full border px-3 py-1 font-mono text-xs',
                    exp.current ? 'border-primary/30 bg-primary/10 text-primary' : 'text-muted-foreground',
                  )}
                >
                  {exp.period}
                </span>
              </header>

              <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {exp.technologies.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologias utilizadas">
                  {exp.technologies.map((tech) => (
                    <li key={tech} className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
