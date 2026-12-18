import { api } from '@/lib/api'
import type { Contact, ContactRequest } from '../types/contact'

export async function getContacts() {
  const { data } = await api.get<Contact[]>('/Contact')
  return data
}

export async function getContactById(id: string) {
  const { data } = await api.get<Contact>(`/Contact/${id}`)
  return data
}

export async function createContact(request: ContactRequest) {
  const { data } = await api.post<Contact>('/Contact', request)
  return data
}

export async function updateContact(id: string, request: ContactRequest) {
  const { data } = await api.put<Contact>(`/Contact/${id}`, request)
  return data
}

export async function deleteContact(id: string) {
  await api.delete(`/Contact/${id}`)
}
