import { useQuery } from '@tanstack/react-query'
import { AboutRepository } from '../repository/AboutRepository'

export function useAboutViewModel() {
  const { data, isLoading } = useQuery({
    queryKey: ['about'],
    queryFn: async () => {
      const [personalInfo, paragraphs, sections, experiences, education, certifications, studying] = await Promise.all([
        AboutRepository.getPersonalInfo(),
        AboutRepository.getAboutText(),
        AboutRepository.getSections(),
        AboutRepository.getExperiences(),
        AboutRepository.getEducation(),
        AboutRepository.getCertifications(),
        AboutRepository.getStudying(),
      ])
      return { personalInfo, paragraphs, sections, experiences, education, certifications, studying }
    },
  })

  return {
    personalInfo: data?.personalInfo ?? null,
    paragraphs: data?.paragraphs ?? [],
    sections: data?.sections ?? [],
    experiences: data?.experiences ?? [],
    education: data?.education ?? [],
    certifications: data?.certifications ?? [],
    studying: data?.studying ?? [],
    isLoading,
  }
}
