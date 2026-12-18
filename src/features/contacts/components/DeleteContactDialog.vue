<script setup lang="ts">
import { HugeiconsIcon } from '@hugeicons/vue'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import type { Contact } from '../types/contact'

const open = defineModel<boolean>('open', { required: true })

defineProps<{
  contact: Contact | null
  // Estado de la petición; lo maneja el padre con TanStack Query
  isDeleting?: boolean
  error?: string | null
}>()

const emit = defineEmits<{
  confirm: []
}>()
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogMedia class="bg-destructive/10 text-destructive">
          <HugeiconsIcon :icon="Delete02Icon" />
        </AlertDialogMedia>
        <AlertDialogTitle>¿Eliminar contacto?</AlertDialogTitle>
        <AlertDialogDescription>
          Se eliminará a <span class="font-medium text-foreground">{{ contact?.name }}</span> de tu
          agenda. Esta acción no se puede deshacer.
        </AlertDialogDescription>
      </AlertDialogHeader>

      <p v-if="error" class="text-sm text-destructive">{{ error }}</p>

      <AlertDialogFooter>
        <AlertDialogCancel :disabled="isDeleting">Cancelar</AlertDialogCancel>

        <Button variant="destructive" :disabled="isDeleting" @click="emit('confirm')">
          {{ isDeleting ? 'Eliminando...' : 'Eliminar' }}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
