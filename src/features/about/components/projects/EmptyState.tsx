import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed px-6 py-16 text-center">
      <SearchX className="mb-4 size-8 text-muted-foreground" />
      <p className="font-medium">Nenhum projeto encontrado</p>
      <p className="mt-1 text-sm text-muted-foreground">Tente outra busca ou remova os filtros.</p>
      <Button variant="outline" size="sm" className="mt-5" onClick={onClear}>
        Limpar filtros
      </Button>
    </div>
  )
}
