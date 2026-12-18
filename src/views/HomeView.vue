<script setup lang="ts">
import AppLayout from '@/components/AppLayout.vue'
import ContactList from '@/features/contacts/components/ContactList.vue'
</script>

<template>
  <AppLayout>
    <h1 class="mb-8 text-center text-4xl font-bold">Mis contactos</h1>
    <ContactList />
  </AppLayout>
</template>
