<script setup lang="ts">
import { ref } from 'vue'
import { HugeiconsIcon } from '@hugeicons/vue'
import { ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

// Sin esto, id/required/autocomplete (y los eventos de vee-validate como onBlur)
// caerían en el <div> raíz y no en el <input>
defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ default: '' })

const isVisible = ref(false)
</script>

<template>
  <div class="relative">
    <Input v-bind="$attrs" v-model="model" :type="isVisible ? 'text' : 'password'" class="pr-9" />
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      class="absolute top-1/2 right-0.5 -translate-y-1/2"
      :aria-label="isVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'"
      @click="isVisible = !isVisible"
    >
      <HugeiconsIcon :icon="isVisible ? ViewOffSlashIcon : ViewIcon" class="size-4" />
    </Button>
  </div>
</template>
