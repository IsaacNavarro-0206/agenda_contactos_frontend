<script setup lang="ts">
import { computed, ref } from 'vue'
import { HugeiconsIcon } from '@hugeicons/vue'
import { Add01Icon } from '@hugeicons/core-free-icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getErrorMessage } from '@/lib/api'
import ContactCard from './ContactCard.vue'
import ContactFormDialog from './ContactFormDialog.vue'
import DeleteContactDialog from './DeleteContactDialog.vue'
import {
  useContacts,
  useCreateContact,
  useDeleteContact,
  useUpdateContact,
} from '../composables/useContacts'
import type { Contact, ContactRequest } from '../types/contact'

const { data: contacts, isPending, isError, error, refetch } = useContacts()

const createContact = useCreateContact()
const updateContact = useUpdateContact()
const deleteContact = useDeleteContact()

const isDialogOpen = ref(false)
const editingContact = ref<Contact | null>(null)
const searchTerm = ref('')

const filteredContacts = computed(() => {
  const term = searchTerm.value.toLowerCase()

  return (contacts.value ?? []).filter(
    (c) =>
      c.name.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.phone.includes(term),
  )
})

const saveError = computed(() => createContact.error.value ?? updateContact.error.value)
const isSaving = computed(() => createContact.isPending.value || updateContact.isPending.value)

function handleAdd() {
  editingContact.value = null
  createContact.reset()
  updateContact.reset()
  isDialogOpen.value = true
}

function handleEdit(contact: Contact) {
  editingContact.value = contact
  createContact.reset()
  updateContact.reset()
  isDialogOpen.value = true
}

function handleSave(data: ContactRequest) {
  const onSuccess = () => {
    isDialogOpen.value = false
  }

  if (editingContact.value) {
    updateContact.mutate({ id: editingContact.value.id, request: data }, { onSuccess })
  } else {
    createContact.mutate(data, { onSuccess })
  }
}

const isDeleteDialogOpen = ref(false)
const contactToDelete = ref<Contact | null>(null)

function handleDelete(contact: Contact) {
  contactToDelete.value = contact
  deleteContact.reset() // limpiar el error de un intento anterior
  isDeleteDialogOpen.value = true
}

function confirmDelete() {
  if (!contactToDelete.value) return

  deleteContact.mutate(contactToDelete.value.id, {
    onSuccess: () => {
      isDeleteDialogOpen.value = false
    },
  })
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between gap-4">
      <Input
        v-model="searchTerm"
        type="search"
        placeholder="Buscar contactos..."
        class="max-w-sm"
      />
      <Button @click="handleAdd">
        <HugeiconsIcon :icon="Add01Icon" class="size-4" />
        Agregar Contacto
      </Button>
    </div>

    <p v-if="isPending" class="text-center text-muted-foreground">Cargando contactos...</p>

    <div v-else-if="isError" class="space-y-2 text-center">
      <p class="text-destructive">{{ getErrorMessage(error) }}</p>
      <Button variant="outline" @click="refetch()">Reintentar</Button>
    </div>

    <div v-else-if="filteredContacts.length > 0" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <ContactCard
        v-for="contact in filteredContacts"
        :key="contact.id"
        :contact="contact"
        @edit="handleEdit(contact)"
        @delete="handleDelete(contact)"
      />
    </div>

    <p v-else class="text-center text-muted-foreground">
      {{
        searchTerm ? 'No se encontraron contactos.' : 'Aún no tienes contactos. ¡Agrega el primero!'
      }}
    </p>

    <ContactFormDialog
      v-model:open="isDialogOpen"
      :contact="editingContact"
      :is-saving="isSaving"
      :error="saveError ? getErrorMessage(saveError) : null"
      @save="handleSave"
    />

    <DeleteContactDialog
      v-model:open="isDeleteDialogOpen"
      :contact="contactToDelete"
      :is-deleting="deleteContact.isPending.value"
      :error="
        deleteContact.isError.value
          ? getErrorMessage(deleteContact.error.value, 'No se pudo eliminar el contacto.')
          : null
      "
      @confirm="confirmDelete"
    />
  </div>
</template>
