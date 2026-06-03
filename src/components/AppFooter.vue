<script setup>
import { RouterLink } from 'vue-router'

const links = [
  { label: 'About', to: '/about' },
  { label: 'Q&A', to: '/qa' },
  { label: 'Contact', to: '/contact' },
]
</script>

<template>
  <footer class="py-10 px-6 border-t" style="border-color: var(--p-surface-200)">
    <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="flex flex-col items-center md:items-start gap-1">
        <span class="font-bold text-lg">AzaBank</span>
        <span class="text-sm" style="color: var(--p-text-muted-color)">Modern banking for everyone.</span>
      </div>

      <div class="flex gap-6 text-sm">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="transition-colors hover:text-primary"
          style="color: var(--p-text-muted-color)"
        >
          {{ link.label }}
        </RouterLink>
      </div>

      <span class="text-sm" style="color: var(--p-text-muted-color)">
        © {{ new Date().getFullYear() }} AzaBank. All rights reserved.
      </span>
    </div>
  </footer>
</template>
