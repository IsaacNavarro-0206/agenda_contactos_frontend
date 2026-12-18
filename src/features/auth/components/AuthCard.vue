<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { ContactBookIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'

defineProps<{ title: string; description: string }>()
</script>

<template>
  <div class="flex min-h-svh items-center justify-center bg-muted/40 p-4">
    <div class="w-full max-w-sm space-y-6">
      <div class="flex items-center justify-center gap-2 text-xl font-semibold">
        <HugeiconsIcon :icon="ContactBookIcon" class="size-6" />
        Agenda de Contactos
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{{ title }}</CardTitle>
          <CardDescription>{{ description }}</CardDescription>
        </CardHeader>

        <CardContent>
          <slot />
        </CardContent>

        <CardFooter class="justify-center text-sm text-muted-foreground">
          <slot name="footer" />
        </CardFooter>
      </Card>
    </div>
  </div>
</template>
