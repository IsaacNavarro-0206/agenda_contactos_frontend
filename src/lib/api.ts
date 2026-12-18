import axios from 'axios'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'
import { queryClient } from '@/lib/query-client'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use((config) => {
  const auth = useAuthStore()

  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const auth = useAuthStore()

    if (axios.isAxiosError(error) && error.response?.status === 401 && auth.token) {
      auth.logout()

      queryClient.clear()
      await router.push({
        name: 'login',
        // Guardamos a dónde iba, para volver ahí después del login (paso 6.6)
        query: { redirect: router.currentRoute.value.fullPath },
      })
    }

    return Promise.reject(error)
  },
)

// La API responde los 400 con un array de mensajes: ["El nombre es obligatorio.", ...]
// Esta función convierte cualquier error en un texto para mostrar al usuario.
export function getErrorMessage(error: unknown, fallback = 'Ocurrió un error inesperado.'): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'No se pudo conectar con el servidor.'

    const data: unknown = error.response.data
    if (Array.isArray(data) && data.length > 0) return data.join(' ')
  }

  return fallback
}
