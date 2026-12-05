import { homePersonalInfoMock, homeSkillsMock, homeStatsMock } from '@/features/about/mocks/home.mock'
import { mockApi } from '@/features/about/mocks/utils'
import type { PersonalInfo, Skill, Stat } from '../models/HomeModels'

export const HomeRepository = {
  getPersonalInfo: (): Promise<PersonalInfo> => mockApi(homePersonalInfoMock),
  getSkills: (): Promise<Skill[]> => mockApi(homeSkillsMock),
  getStats: (): Promise<Stat[]> => mockApi(homeStatsMock),
}
