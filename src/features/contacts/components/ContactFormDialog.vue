<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Contact, ContactRequest } from '../types/contact'

const open = defineModel<boolean>('open', { required: true })

const props = defineProps<{
  contact: Contact | null
  isSaving?: boolean
  error?: string | null
}>()

const emit = defineEmits<{ save: [data: ContactRequest] }>()

const isEditing = computed(() => props.contact !== null)

const form = reactive<ContactRequest>({ name: '', phone: '', email: '' })

watch(open, (isOpen) => {
  if (!isOpen) return

  form.name = props.contact?.name ?? ''
  form.email = props.contact?.email ?? ''
  form.phone = props.contact?.phone ?? ''
})

function handleSubmit() {
  emit('save', { ...form })
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>{{ isEditing ? 'Editar contacto' : 'Agregar contacto' }}</DialogTitle>
        <DialogDescription>
          {{
            isEditing
              ? 'Modifica los datos del contacto.'
              : 'Completa los datos del nuevo contacto.'
          }}
        </DialogDescription>
      </DialogHeader>

      <form class="space-y-4" @submit.prevent="handleSubmit">
        <div class="space-y-2">
          <Label for="contact-name">Nombre</Label>
          <Input
            id="contact-name"
            v-model="form.name"
            autocomplete="off"
            minlength="3"
            maxlength="255"
            required
          />
        </div>

        <div class="space-y-2">
          <Label for="contact-email">Correo electrónico</Label>
          <Input id="contact-email" v-model="form.email" type="email" autocomplete="off" required />
        </div>

        <div class="space-y-2">
          <Label for="contact-phone">Teléfono</Label>
          <Input
            id="contact-phone"
            v-model="form.phone"
            type="tel"
            autocomplete="off"
            placeholder="3001234567"
            pattern="\+?\d{10,15}"
            title="Entre 10 y 15 dígitos, opcionalmente con + al inicio"
            required
          />
        </div>

        <p v-if="error" class="text-sm text-destructive">{{ error }}</p>

        <DialogFooter>
          <Button type="button" variant="outline" @click="open = false">Cancelar</Button>
          <Button type="submit" :disabled="isSaving">
            {{ isSaving ? 'Guardando...' : isEditing ? 'Guardar' : 'Agregar' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
