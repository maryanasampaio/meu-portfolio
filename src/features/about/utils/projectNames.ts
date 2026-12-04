import type { Project } from '../models/ProjectsModels'

const FRONTEND_TECHS = ['React', 'Angular', 'Next.js', 'React Native']

/** "Util Lar — Gestão de Loja de Móveis" → { title: "Util Lar", subtitle: "Gestão de Loja de Móveis" } */
export function splitProjectName(project: Project) {
  const [title, ...rest] = project.name.split(' — ')
  return { title, subtitle: rest.join(' — ') || undefined }
}

/** "Util Lar — Gestão..." → "util-lar" */
export function projectSlug(project: Project) {
  return splitProjectName(project)
    .title.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/** Nome de "arquivo" exibido no cabeçalho do card: util-lar.tsx / coffee-api.ts */
export function projectFileName(project: Project) {
  const isFrontend = project.technologies.some((t) => FRONTEND_TECHS.includes(t))
  return `${projectSlug(project)}.${isFrontend ? 'tsx' : 'ts'}`
}

/** Id do card do projeto na lista (usado pelo carrossel para rolar até ele) */
export function projectAnchorId(project: Project) {
  return `projeto-${projectSlug(project)}`
}
