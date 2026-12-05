export const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
] as const

export type SectionId = (typeof NAV_ITEMS)[number]['id']

export const SOCIAL_LINKS = {
  github: 'https://github.com/maryanasampaio',
  linkedin: 'https://www.linkedin.com/in/maryanasampaio',
} as const
