<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Breadcrumb from 'primevue/breadcrumb'

const route = useRoute()

function formatName(name) {
  return name
    .replace(/^dashboard-/, '')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

const home = { label: 'Dashboard', route: '/dashboard' }

const items = computed(() => {
  const current = route.matched.at(-1)
  if (!current || current.name === 'dashboard' || current.name === 'dashboard-home') return []
  return [{ label: formatName(String(current.name)), route: route.path }]
})
</script>

<template>
  <div>
    <Breadcrumb :home="home" :model="items" class="!bg-transparent">
      <template #item="{ item }">
        <RouterLink :to="item.route" class="text-(--p-primary-color)">{{ item.label }}</RouterLink>
      </template>
    </Breadcrumb>
  </div>
</template>
