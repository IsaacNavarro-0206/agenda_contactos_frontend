<script setup lang="ts">
import { computed } from 'vue'
import { HugeiconsIcon } from '@hugeicons/vue'
import { Mail01Icon, CallIcon, PencilEdit02Icon, Delete02Icon } from '@hugeicons/core-free-icons'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { Contact } from '../types/contact'

const props = defineProps<{ contact: Contact }>()

const emit = defineEmits<{ edit: []; delete: [] }>()

const initials = computed(() =>
  props.contact.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase(),
)

const avatarUrl = computed(
  () => `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(props.contact.name)}`,
)
</script>

<template>
  <Card class="overflow-hidden transition-all hover:shadow-lg">
    <CardContent class="p-6">
      <div class="flex items-center gap-4">
        <Avatar class="size-12">
          <AvatarImage :src="avatarUrl" :alt="contact.name" />
          <AvatarFallback>{{ initials }}</AvatarFallback>
        </Avatar>

        <div>
          <h3 class="text-lg font-semibold">{{ contact.name }}</h3>
          <div class="flex items-center text-sm text-muted-foreground">
            <HugeiconsIcon :icon="Mail01Icon" class="mr-2 size-4" />
            {{ contact.email }}
          </div>
          <div class="flex items-center text-sm text-muted-foreground">
            <HugeiconsIcon :icon="CallIcon" class="mr-2 size-4" />
            {{ contact.phone }}
          </div>
        </div>
      </div>
    </CardContent>

    <CardFooter class="bg-muted/50 p-2">
      <div class="flex w-full justify-end gap-2">
        <Button variant="ghost" size="icon" aria-label="Editar contacto" @click="emit('edit')">
          <HugeiconsIcon :icon="PencilEdit02Icon" class="size-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Eliminar contacto" @click="emit('delete')">
          <HugeiconsIcon :icon="Delete02Icon" class="size-4" />
        </Button>
      </div>
    </CardFooter>
  </Card>
</template>
