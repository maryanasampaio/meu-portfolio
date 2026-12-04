import type { Stat } from '@/features/about/models/HomeModels'

export function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-card/90 px-5 py-4">
          <dt className="text-xs text-muted-foreground">{stat.label}</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
