<script setup lang="ts">
import { watch } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import AppLayout from '@/components/AppLayout.vue'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getErrorMessage } from '@/lib/api'
import {
  useCurrentUser,
  useDeleteCurrentUser,
  useLogout,
  useUpdateCurrentUser,
} from '@/features/auth/composables/useAuth'

const profileSchema = toTypedSchema(
  z.object({
    name: z
      .string()
      .min(3, 'El nombre debe tener al menos 3 caracteres.')
      .max(255, 'El nombre no puede exceder los 255 caracteres.'),
    email: z
      .string()
      .min(1, 'El correo electrónico es obligatorio.')
      .email('El correo electrónico debe tener un formato válido.'),
  }),
)

const {
  data: user,
  isPending: isLoadingUser,
  isError: isUserError,
  error: userError,
} = useCurrentUser()
const updateUser = useUpdateCurrentUser()
const deleteUser = useDeleteCurrentUser()
const logout = useLogout()

const { defineField, handleSubmit, errors, resetForm, meta } = useForm({
  validationSchema: profileSchema,
  initialValues: { name: '', email: '' },
})

const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')

watch(
  user,
  (current) => {
    if (current) resetForm({ values: { name: current.name, email: current.email } })
  },
  { immediate: true },
)

const onSubmit = handleSubmit((values) => {
  updateUser.mutate(values)
})

function handleDeleteAccount() {
  if (
    !confirm('¿Eliminar tu cuenta? Se borrarán también todos tus contactos. No se puede deshacer.')
  ) {
    return
  }
  deleteUser.mutate(undefined, { onSuccess: () => logout() })
}
</script>

<template>
  <AppLayout>
    <div class="mx-auto max-w-lg space-y-6">
      <h1 class="text-3xl font-bold">Mi perfil</h1>

      <p v-if="isLoadingUser" class="text-muted-foreground">Cargando perfil...</p>
      <p v-else-if="isUserError" class="text-destructive">{{ getErrorMessage(userError) }}</p>

      <template v-else>
        <Card>
          <CardHeader>
            <CardTitle>Datos de la cuenta</CardTitle>
            <CardDescription>Actualiza tu nombre o tu correo electrónico.</CardDescription>
          </CardHeader>

          <form novalidate @submit="onSubmit">
            <CardContent class="space-y-4">
              <div class="space-y-2">
                <Label for="profile-name">Nombre</Label>
                <Input
                  id="profile-name"
                  v-model="name"
                  v-bind="nameAttrs"
                  autocomplete="name"
                  :aria-invalid="!!errors.name"
                />
                <p v-if="errors.name" class="text-sm text-destructive">{{ errors.name }}</p>
              </div>

              <div class="space-y-2">
                <Label for="profile-email">Correo electrónico</Label>
                <Input
                  id="profile-email"
                  v-model="email"
                  v-bind="emailAttrs"
                  type="email"
                  autocomplete="email"
                  :aria-invalid="!!errors.email"
                />
                <p v-if="errors.email" class="text-sm text-destructive">{{ errors.email }}</p>
              </div>

              <p v-if="updateUser.isError.value" class="text-sm text-destructive">
                {{ getErrorMessage(updateUser.error.value, 'No se pudieron guardar los cambios.') }}
              </p>
              <p
                v-else-if="updateUser.isSuccess.value && !meta.dirty"
                class="text-sm text-muted-foreground"
              >
                Cambios guardados.
              </p>
            </CardContent>

            <CardFooter class="mt-6 justify-end">
              <Button type="submit" :disabled="!meta.dirty || updateUser.isPending.value">
                {{ updateUser.isPending.value ? 'Guardando...' : 'Guardar cambios' }}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <Card class="border-destructive/50">
          <CardHeader>
            <CardTitle class="text-destructive">Eliminar cuenta</CardTitle>
            <CardDescription>
              Se borrarán tu cuenta y todos tus contactos de forma permanente.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p v-if="deleteUser.isError.value" class="mb-4 text-sm text-destructive">
              {{ getErrorMessage(deleteUser.error.value, 'No se pudo eliminar la cuenta.') }}
            </p>
            <Button
              variant="destructive"
              :disabled="deleteUser.isPending.value"
              @click="handleDeleteAccount"
            >
              {{ deleteUser.isPending.value ? 'Eliminando...' : 'Eliminar mi cuenta' }}
            </Button>
          </CardContent>
        </Card>
      </template>
    </div>
  </AppLayout>
</template>
