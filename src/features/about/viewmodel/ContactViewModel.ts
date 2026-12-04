import { useQuery } from '@tanstack/react-query'
import { ContactRepository } from '../repository/ContactRepository'

export function useContactViewModel() {
  const { data, isLoading } = useQuery({
    queryKey: ['contact'],
    queryFn: async () => {
      const [contacts, pageInfo] = await Promise.all([ContactRepository.getContacts(), ContactRepository.getPageInfo()])
      return { contacts, pageInfo }
    },
  })

  return {
    contacts: data?.contacts ?? [],
    pageInfo: data?.pageInfo ?? null,
    isLoading,
  }
}
