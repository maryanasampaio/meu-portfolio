export interface PersonalInfo {
  name: string
  title: string
  description: string
  availability: string
  githubUrl: string
  linkedinUrl: string
}

export type SkillIcon = 'Code2' | 'Layers' | 'Database'

export interface Skill {
  title: string
  description: string
  technologies: string[]
  icon: SkillIcon
}

export interface Stat {
  value: string
  label: string
}
