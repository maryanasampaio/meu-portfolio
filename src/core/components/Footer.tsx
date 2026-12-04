import { SOCIAL_LINKS } from '@/core/constants/navigation'

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} <span className="text-foreground">Maryana Sampaio</span>
        </p>
        <div className="flex gap-6">
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="hover:text-lime">
            GitHub
          </a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-lime">
            LinkedIn
          </a>
          <a href="#inicio" className="hover:text-lime">
            Topo ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
