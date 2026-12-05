import { NAV_ITEMS, SOCIAL_LINKS } from '@/core/constants/navigation'
import { useActiveSection } from '@/core/hooks/useActiveSection'
import { useScrolled } from '@/core/hooks/useScrolled'
import { cn } from '@/lib/utils'

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export function Navbar() {
  const active = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled ? 'border-border bg-background/80 backdrop-blur-xl' : 'border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a href="#inicio" className="text-[15px] font-semibold">
          maryana sampaio<span className="text-lime">.</span>
        </a>
        <nav aria-label="Seções" className="hidden gap-8 text-sm md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
              className={cn('transition-colors', active === item.id ? 'text-lime' : 'text-muted-foreground hover:text-foreground')}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-foreground">
          GitHub ↗
        </a>
      </div>
      <nav aria-label="Seções" className="no-scrollbar flex gap-5 overflow-x-auto px-6 pb-3 text-sm md:hidden">
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={cn('shrink-0', active === item.id ? 'text-lime' : 'text-muted-foreground')}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
