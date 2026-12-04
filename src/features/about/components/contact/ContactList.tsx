import { ArrowUpRight, Github, Instagram, Linkedin, Mail, type LucideIcon } from 'lucide-react'
import type { Contact, ContactIcon } from '@/features/about/models/ContactModels'

const ICONS: Record<ContactIcon, LucideIcon> = { Mail, Linkedin, Github, Instagram }

export function ContactList({ contacts }: { contacts: Contact[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {contacts.map((contact) => {
        const Icon = ICONS[contact.icon]
        const external = !contact.href.startsWith('mailto:')
        return (
          <li key={contact.label}>
            <a
              href={contact.href}
              {...(external && { target: '_blank', rel: 'noreferrer' })}
              className="group flex items-center gap-4 rounded-xl border bg-background/50 p-4 transition-colors hover:border-primary/40 hover:bg-primary/5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-muted-foreground">{contact.label}</span>
                <span className="block truncate text-sm font-medium">{contact.value}</span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
