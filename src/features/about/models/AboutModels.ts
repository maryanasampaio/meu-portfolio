export interface AboutPersonalInfo {
  name: string
  profileImage: string
}

export interface AboutParagraph {
  content: string
  /** Trecho de `content` que deve aparecer em destaque */
  highlight?: string
}

export interface AboutSection {
  title: string
  description: string
}
