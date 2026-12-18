<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { HugeiconsIcon } from '@hugeicons/vue'
import { ContactBookIcon, Logout01Icon, UserCircleIcon } from '@hugeicons/core-free-icons'
import { Button } from '@/components/ui/button'
import { useCurrentUser, useLogout } from '@/features/auth/composables/useAuth'

const { data: user } = useCurrentUser()
const logout = useLogout()
</script>

<template>
  <div class="min-h-svh">
    <header class="border-b">
      <div class="container mx-auto flex items-center justify-between gap-4 p-4">
        <RouterLink :to="{ name: 'home' }" class="flex items-center gap-2 text-lg font-semibold">
          <HugeiconsIcon :icon="ContactBookIcon" class="size-6" />
          Agenda de Contactos
        </RouterLink>

        <div class="flex items-center gap-2">
          <Button variant="ghost" as-child>
            <RouterLink :to="{ name: 'profile' }">
              <HugeiconsIcon :icon="UserCircleIcon" class="size-4" />
              {{ user?.name ?? 'Mi perfil' }}
            </RouterLink>
          </Button>
          <Button variant="outline" @click="logout">
            <HugeiconsIcon :icon="Logout01Icon" class="size-4" />
            Cerrar sesión
          </Button>
        </div>
      </div>
    </header>

    <main class="container mx-auto p-4">
      <slot />
    </main>
  </div>
</template>
