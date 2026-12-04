import { contactsMock, contactsPageInfoMock } from '@/features/about/mocks/contacts.mock'
import { mockApi } from '@/features/about/mocks/utils'
import type { Contact, PageInfo } from '../models/ContactModels'

export const ContactRepository = {
  getContacts: (): Promise<Contact[]> => mockApi(contactsMock),
  getPageInfo: (): Promise<PageInfo> => mockApi(contactsPageInfoMock),
}
