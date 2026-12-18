import { QueryClient } from '@tanstack/vue-query'
import { isAxiosError } from 'axios'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Reintentar solo errores de red o 5xx; un 400/401/404 no va a cambiar
      retry: (failureCount, error) => {
        if (isAxiosError(error) && error.response && error.response.status < 500) return false

        return failureCount < 2
      },
    },
  },
})
