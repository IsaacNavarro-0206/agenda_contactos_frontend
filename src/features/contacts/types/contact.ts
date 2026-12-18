export interface Contact {
  id: string
  name: string
  phone: string
  email: string
  userId: string
}

export type ContactRequest = Pick<Contact, 'name' | 'phone' | 'email'>
