export type ProjectCategory = 'Fullstack' | 'Frontend' | 'Backend' | 'Mobile'

export interface Project {
  name: string
  description: string
  longDescription: string
  technologies: string[]
  github?: string
  demo?: string
  docs?: string
  category: ProjectCategory
  isGroupParticipation?: boolean
  highlight?: boolean
  imageUrl?: string
  videoUrl?: string
  endpoints?: string[]
  /** Imagem de capa para o carrossel (se ausente, usa o vídeo, a imagem ou uma capa gerada) */
  coverUrl?: string
}
