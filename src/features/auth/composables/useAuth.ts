import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import {
  deleteCurrentUser,
  getCurrentUser,
  login,
  register,
  updateCurrentUser,
} from '../services/auth'
import type { LoginRequest, RegisterUserRequest, UpdateUserRequest } from '../types/auth'

export const userKeys = {
  me: ['user', 'me'] as const,
}

export function useLogin() {
  return useMutation({
    mutationFn: (request: LoginRequest) => login(request),
  })
}

export function useRegister() {
  return useMutation({
    mutationFn: (request: RegisterUserRequest) => register(request),
  })
}

export function useCurrentUser() {
  return useQuery({
    queryKey: userKeys.me,
    queryFn: getCurrentUser,
  })
}

export function useUpdateCurrentUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: UpdateUserRequest) => updateCurrentUser(request),
    // La API devuelve el usuario actualizado: lo escribimos directo en la caché
    // en lugar de invalidar (así nos ahorramos un GET /me).
    onSuccess: (user) => queryClient.setQueryData(userKeys.me, user),
  })
}

export function useLogout() {
  const auth = useAuthStore()
  const queryClient = useQueryClient()
  const router = useRouter()

  return async function logout() {
    auth.logout()
    queryClient.clear()
    await router.push({ name: 'login' })
  }
}

export function useDeleteCurrentUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteCurrentUser,
    onSuccess: () => queryClient.clear(),
  })
}
