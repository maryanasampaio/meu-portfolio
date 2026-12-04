import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { SectionId } from '@/core/constants/navigation'

interface SectionProps {
  id: SectionId
  children: ReactNode
  className?: string
}

export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('relative py-20 sm:py-28', className)}>
      {children}
    </section>
  )
}

export function SectionSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-busy="true" aria-label="Carregando">
      <div className="h-3 w-32 rounded bg-muted" />
      <div className="h-8 w-72 rounded bg-muted" />
      <div className="h-4 w-full max-w-xl rounded bg-muted" />
      <div className="mt-8 h-48 w-full rounded-xl bg-muted" />
    </div>
  )
}
