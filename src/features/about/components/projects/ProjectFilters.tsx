import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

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

const pill = (selected: boolean) =>
  cn(
    'shrink-0 rounded-full border px-4 py-1.5 text-sm transition-colors',
    selected ? 'border-lime bg-lime text-lime-foreground' : 'border-input text-muted-foreground hover:border-lime/60 hover:text-foreground',
  )

export function ProjectFilters(props: Readonly<ProjectFiltersProps>) {
  const { categories, selectedCategory, onSelectCategory, techFilters, selectedTech, onSelectTech, searchTerm, onSearchChange } =
    props

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Categorias" className="no-scrollbar flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button key={cat} type="button" role="tab" aria-selected={selectedCategory === cat} onClick={() => onSelectCategory(cat)} className={pill(selectedCategory === cat)}>
              {cat}
            </button>
          ))}
        </div>
        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar projeto ou tecnologia"
            aria-label="Buscar projetos"
            className="h-10 w-full rounded-full border border-input bg-card pr-10 pl-11 text-sm outline-none placeholder:text-muted-foreground focus:border-lime [&::-webkit-search-cancel-button]:hidden"
          />
          {searchTerm && (
            <button type="button" onClick={() => onSearchChange('')} aria-label="Limpar busca" className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
        {techFilters.map((tech) => (
          <button
            key={tech}
            type="button"
            aria-pressed={selectedTech === tech}
            onClick={() => onSelectTech(tech)}
            className={cn('transition-colors', selectedTech === tech ? 'text-lime underline underline-offset-4' : 'text-muted-foreground hover:text-foreground')}
          >
            {tech}
          </button>
        ))}
      </div>
    </div>
  )
}
