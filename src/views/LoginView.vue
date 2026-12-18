<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getErrorMessage } from '@/lib/api'
import { useAuthStore } from '@/stores/auth'
import AuthCard from '@/features/auth/components/AuthCard.vue'
import PasswordInput from '@/features/auth/components/PasswordInput.vue'
import { useLogin } from '@/features/auth/composables/useAuth'

const loginSchema = toTypedSchema(
  z.object({
    email: z
      .string()
      .min(1, 'El correo electrónico es obligatorio.')
      .email('El correo electrónico no es válido.'),
    password: z.string().min(1, 'La contraseña es obligatoria.'),
  }),
)

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: loginSchema,
  initialValues: { email: '', password: '' },
})

const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const { mutate, isPending, isError, error } = useLogin()

function getSafeRedirect() {
  const redirect = route.query.redirect
  return typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')
    ? redirect
    : '/'
}

const onSubmit = handleSubmit((values) => {
  mutate(values, {
    onSuccess: ({ token }) => {
      auth.setToken(token)
      router.push(getSafeRedirect())
    },
  })
})
</script>

<template>
  <AuthCard
    title="Iniciar sesión"
    description="Ingresa tu correo y contraseña para ver tus contactos."
  >
    <form class="space-y-4" novalidate @submit="onSubmit">
      <div class="space-y-2">
        <Label for="email">Correo electrónico</Label>
        <Input
          id="email"
          v-model="email"
          v-bind="emailAttrs"
          type="email"
          autocomplete="email"
          placeholder="tu@correo.com"
          :aria-invalid="!!errors.email"
        />
        <p v-if="errors.email" class="text-sm text-destructive">{{ errors.email }}</p>
      </div>

      <div class="space-y-2">
        <Label for="password">Contraseña</Label>
        <PasswordInput
          id="password"
          v-model="password"
          v-bind="passwordAttrs"
          autocomplete="current-password"
          :aria-invalid="!!errors.password"
        />
        <p v-if="errors.password" class="text-sm text-destructive">{{ errors.password }}</p>
      </div>

      <p v-if="isError" class="text-sm text-destructive">
        {{ getErrorMessage(error, 'Correo o contraseña incorrectos.') }}
      </p>

      <Button type="submit" class="w-full" :disabled="isPending">
        {{ isPending ? 'Iniciando sesión...' : 'Iniciar sesión' }}
      </Button>
    </form>

    <template #footer>
      ¿No tienes cuenta?
      <RouterLink
        :to="{ name: 'register' }"
        class="ml-1 font-medium text-foreground underline-offset-4 hover:underline"
      >
        Regístrate
      </RouterLink>
    </template>
  </AuthCard>
</template>
