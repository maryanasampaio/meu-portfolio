import { useQuery } from '@tanstack/react-query'
import { HomeRepository } from '../repository/HomeRepository'

export function useHomeViewModel() {
  const { data, isLoading } = useQuery({
    queryKey: ['home'],
    queryFn: async () => {
      const [personalInfo, skills, stats] = await Promise.all([
        HomeRepository.getPersonalInfo(),
        HomeRepository.getSkills(),
        HomeRepository.getStats(),
      ])
      return { personalInfo, skills, stats }
    },
  })

  return {
    personalInfo: data?.personalInfo ?? null,
    skills: data?.skills ?? [],
    stats: data?.stats ?? [],
    isLoading,
  }
}
