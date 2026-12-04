import { ArrowUp } from 'lucide-react'
import { SOCIAL_LINKS } from '@/core/constants/navigation'

export function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} <span className="font-medium text-foreground">Maryana Sampaio</span>
          <span className="mx-2 text-border">·</span>
          Feito com React, TypeScript e Tailwind CSS
        </p>
        <div className="flex items-center gap-5">
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
            GitHub
          </a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
            LinkedIn
          </a>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            aria-label="Voltar ao topo"
          >
            Topo <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
