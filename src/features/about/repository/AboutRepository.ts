import { aboutPersonalInfoMock, aboutSectionsMock, aboutTextMock } from '@/features/about/mocks/about.mock'
import { experiencesMock } from '@/features/about/mocks/experiences.mock'
import { educationMock } from '@/features/about/mocks/education.mock'
import { mockApi } from '@/features/about/mocks/utils'
import type { AboutParagraph, AboutPersonalInfo, AboutSection } from '../models/AboutModels'
import type { Experience } from '../models/ExperienceModels'
import type { Education } from '../models/EducationModels'

export const AboutRepository = {
  getPersonalInfo: (): Promise<AboutPersonalInfo> => mockApi(aboutPersonalInfoMock),
  getAboutText: (): Promise<AboutParagraph[]> => mockApi(aboutTextMock),
  getSections: (): Promise<AboutSection[]> => mockApi(aboutSectionsMock),
  getExperiences: (): Promise<Experience[]> => mockApi(experiencesMock),
  getEducation: (): Promise<Education[]> => mockApi(educationMock),
}
