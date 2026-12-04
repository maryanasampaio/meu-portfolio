import { Github, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NAV_ITEMS, SOCIAL_LINKS } from '@/core/constants/navigation'
import { useActiveSection } from '@/core/hooks/useActiveSection'
import { useScrolled } from '@/core/hooks/useScrolled'
import { useTheme } from '@/core/theme/useTheme'
import { cn } from '@/lib/utils'

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export function Header() {
  const active = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled ? 'border-border/70 bg-background/75 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" className="group flex items-center gap-2.5" aria-label="Voltar ao início">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-highlight font-mono text-xs font-bold text-white shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
            MS
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">Maryana Sampaio</span>
        </a>

        <nav aria-label="Seções" className="hidden items-center gap-1 rounded-full border border-border/70 bg-card/50 p-1 backdrop-blur md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.id} id={item.id} active={active === item.id}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github className="size-4" />
            </a>
          </Button>
        </div>
      </div>

      <nav
        aria-label="Seções"
        className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 pb-3 md:hidden"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.id} id={item.id} active={active === item.id}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

function NavLink({ id, active, children }: { id: string; active: boolean; children: React.ReactNode }) {
  return (
    <a
      href={`#${id}`}
      aria-current={active ? 'location' : undefined}
      className={cn(
        'shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
        active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground',
      )}
    >
      {children}
    </a>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-full"
      onClick={toggleTheme}
      aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  )
}
