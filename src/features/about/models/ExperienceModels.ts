export interface Experience {
  role: string
  company: string
  period: string
  location: string
  /** Emprego atual */
  current?: boolean
  responsibilities: string[]
  technologies: string[]
}
