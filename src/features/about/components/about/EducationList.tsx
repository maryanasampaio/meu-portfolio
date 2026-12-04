import { GraduationCap } from 'lucide-react'
import type { Education } from '@/features/about/models/EducationModels'

export function EducationList({ items }: { items: Education[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((edu) => (
        <article
          key={`${edu.institution}-${edu.degree}`}
          className="flex gap-4 rounded-xl border bg-card/60 p-5 backdrop-blur"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-highlight/10 text-highlight ring-1 ring-highlight/20">
            <GraduationCap className="size-5" />
          </span>
          <div>
            <h4 className="font-semibold leading-snug">{edu.degree}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{edu.institution}</p>
            <p className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
              {edu.period}
              {edu.status && (
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-sans font-medium text-emerald-600 dark:text-emerald-400">
                  {edu.status}
                </span>
              )}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
