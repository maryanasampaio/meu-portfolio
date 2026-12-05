export type ContactIcon = 'Mail' | 'Linkedin' | 'Github' | 'Instagram'

export interface Contact {
  icon: ContactIcon
  label: string
  value: string
  href: string
}

export interface PageInfo {
  title: string
  description: string
}
