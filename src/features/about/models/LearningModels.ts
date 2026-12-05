export interface Certification {
  title: string
  issuer: string
  /** Ex.: "Set 2024" */
  issuedAt?: string
  credentialId?: string
  credentialUrl?: string
}

export interface StudyTopic {
  title: string
  description: string
}
