import { api } from '@/lib/api'
import type {
  LoginRequest,
  LoginResponse,
  RegisterUserRequest,
  UpdateUserRequest,
  User,
} from '../types/auth'

export async function login(request: LoginRequest) {
  const { data } = await api.post<LoginResponse>('/auth', request)

  return data
}

export async function register(request: RegisterUserRequest) {
  const { data } = await api.post<User>('/user', request)

  return data
}

export async function getCurrentUser() {
  const { data } = await api.get<User>('/user/me')

  return data
}

export async function updateCurrentUser(request: UpdateUserRequest) {
  const { data } = await api.put<User>('/user/me', request)

  return data
}

export async function deleteCurrentUser() {
  await api.delete('/user/me')
}
