<script setup lang="ts">
import { computed } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { RouterLink, useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getErrorMessage } from '@/lib/api'
import { useAuthStore } from '@/stores/auth'
import AuthCard from '@/features/auth/components/AuthCard.vue'
import PasswordInput from '@/features/auth/components/PasswordInput.vue'
import { useLogin, useRegister } from '@/features/auth/composables/useAuth'

const registerSchema = toTypedSchema(
  z
    .object({
      name: z
        .string()
        .min(3, 'El nombre debe tener al menos 3 caracteres.')
        .max(255, 'El nombre no puede exceder los 255 caracteres.'),
      email: z
        .string()
        .min(1, 'El correo electrónico es obligatorio.')
        .email('El correo electrónico debe tener un formato válido.'),
      password: z
        .string()
        .min(12, 'La contraseña debe tener al menos 12 caracteres.')
        .max(128, 'La contraseña no puede exceder los 128 caracteres.'),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'Las contraseñas no coinciden.',
      path: ['confirmPassword'],
    }),
)

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: registerSchema,
  initialValues: { name: '', email: '', password: '', confirmPassword: '' },
})

const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')
const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword')

const router = useRouter()
const auth = useAuthStore()
const register = useRegister()
const login = useLogin()

const isPending = computed(() => register.isPending.value || login.isPending.value)
const submitError = computed(() => register.error.value ?? login.error.value)

const onSubmit = handleSubmit(({ name, email, password }) => {
  register.mutate(
    { name, email, password },
    {
      onSuccess: () => {
        login.mutate(
          { email, password },
          {
            onSuccess: ({ token }) => {
              auth.setToken(token)
              router.push({ name: 'home' })
            },
            onError: () => router.push({ name: 'login' }),
          },
        )
      },
    },
  )
})
</script>

<template>
  <AuthCard
    title="Crea tu cuenta"
    description="Regístrate para empezar a administrar tus contactos."
  >
    <form class="space-y-4" novalidate @submit="onSubmit">
      <div class="space-y-2">
        <Label for="name">Nombre</Label>
        <Input
          id="name"
          v-model="name"
          v-bind="nameAttrs"
          autocomplete="name"
          placeholder="Juan Pérez"
          :aria-invalid="!!errors.name"
        />
        <p v-if="errors.name" class="text-sm text-destructive">{{ errors.name }}</p>
      </div>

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
          autocomplete="new-password"
          :aria-invalid="!!errors.password"
        />
        <p v-if="errors.password" class="text-sm text-destructive">{{ errors.password }}</p>
        <p v-else class="text-xs text-muted-foreground">Mínimo 12 caracteres.</p>
      </div>

      <div class="space-y-2">
        <Label for="confirm-password">Repetir contraseña</Label>
        <PasswordInput
          id="confirm-password"
          v-model="confirmPassword"
          v-bind="confirmPasswordAttrs"
          autocomplete="new-password"
          :aria-invalid="!!errors.confirmPassword"
        />
        <p v-if="errors.confirmPassword" class="text-sm text-destructive">
          {{ errors.confirmPassword }}
        </p>
      </div>

      <p v-if="submitError" class="text-sm text-destructive">
        {{ getErrorMessage(submitError, 'No se pudo crear la cuenta.') }}
      </p>

      <Button type="submit" class="w-full" :disabled="isPending">
        {{ isPending ? 'Creando cuenta...' : 'Crear cuenta' }}
      </Button>
    </form>

    <template #footer>
      ¿Ya tienes cuenta?
      <RouterLink
        :to="{ name: 'login' }"
        class="ml-1 font-medium text-foreground underline-offset-4 hover:underline"
      >
        Inicia sesión
      </RouterLink>
    </template>
  </AuthCard>
</template>
