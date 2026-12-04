import { Layers, LayoutGrid, Monitor, Search, Server, Smartphone, X, type LucideIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Todos: LayoutGrid,
  Fullstack: Layers,
  Frontend: Monitor,
  Backend: Server,
  Mobile: Smartphone,
}

interface ProjectFiltersProps {
  categories: string[]
  selectedCategory: string
  onSelectCategory: (category: string) => void
  techFilters: string[]
  selectedTech: string
  onSelectTech: (tech: string) => void
  searchTerm: string
  onSearchChange: (value: string) => void
}

export function ProjectFilters(props: Readonly<ProjectFiltersProps>) {
  const { categories, selectedCategory, onSelectCategory, techFilters, selectedTech, onSelectTech, searchTerm, onSearchChange } =
    props

  return (
    <div className="space-y-4 rounded-xl border bg-card/60 p-3 backdrop-blur sm:p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Categorias" className="no-scrollbar flex gap-1 overflow-x-auto">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat] ?? Layers
            const selected = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectCategory(cat)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  selected
                    ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                )}
              >
                <Icon className="size-3.5" />
                {cat}
              </button>
            )
          })}
        </div>

        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar por nome ou tecnologia..."
            aria-label="Buscar projetos"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-10 rounded-lg bg-background/60 pr-9 pl-9"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpar busca"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t pt-3">
        <span className="mr-1 font-mono text-xs text-muted-foreground">stack:</span>
        {techFilters.map((tech) => {
          const selected = selectedTech === tech
          return (
            <button
              key={tech}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectTech(tech)}
              className={cn(
                'rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
                selected
                  ? 'border-primary/40 bg-primary/10 text-primary'
                  : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
              )}
            >
              {tech}
            </button>
          )
        })}
      </div>
    </div>
  )
}
