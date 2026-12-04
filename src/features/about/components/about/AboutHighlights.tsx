import { Compass, GraduationCap, Sparkles, type LucideIcon } from 'lucide-react'
import type { AboutSection } from '@/features/about/models/AboutModels'

const ICONS: Record<string, LucideIcon> = { Formação: GraduationCap, Interesses: Compass }

export function AboutHighlights({ sections }: { sections: AboutSection[] }) {
  return (
    <div className="space-y-4">
      {sections.map((section) => {
        const Icon = ICONS[section.title] ?? Sparkles
        return (
          <article key={section.title} className="rounded-xl border bg-card/60 p-5 backdrop-blur">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Icon className="size-4 text-primary" />
              {section.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{section.description}</p>
          </article>
        )
      })}
    </div>
  )
}
