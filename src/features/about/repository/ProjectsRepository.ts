import { projectsMock } from '@/features/about/mocks/projects.mock'
import { mockApi } from '@/features/about/mocks/utils'
import type { Project } from '../models/ProjectsModels'

export const ProjectsRepository = {
  getProjects: (): Promise<Project[]> => mockApi(projectsMock),
}
