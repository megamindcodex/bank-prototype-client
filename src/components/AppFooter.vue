<script setup>
import { RouterLink } from 'vue-router'

const siteLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/#services' },
  { label: 'Become a Member', to: '/auth/register' },
]
</script>

<template>
  <footer class="py-14 px-6 bg-slate-900 text-slate-300">
    <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
      <div class="flex flex-col gap-1">
        <span class="font-bold text-lg text-white">Anik Group Credit Union</span>
        <span class="text-sm">© {{ new Date().getFullYear() }} Anik Group Credit Union</span>
      </div>

      <div class="flex flex-col gap-2 text-sm">
        <RouterLink
          v-for="link in siteLinks"
          :key="link.to"
          :to="link.to"
          class="transition-colors hover:text-white w-fit"
        >
          {{ link.label }}
        </RouterLink>
      </div>

      <div class="flex flex-col gap-2 text-sm">
        <span>1 (800) 555-0134</span>
        <span>members@anikgroupcu.example</span>
        <span>Federally insured by NCUA</span>
      </div>
    </div>
  </footer>
</template>
