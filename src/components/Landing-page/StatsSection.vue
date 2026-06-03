<script setup>
const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '$2M+', label: 'Processed Monthly' },
  { value: '99.9%', label: 'Uptime' },
  { value: '50+', label: 'Countries Supported' },
]
</script>

<template>
  <section class="py-24 px-6">
    <div class="max-w-5xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold">Trusted by thousands worldwide</h2>
        <p class="mt-3 text-base" style="color: var(--p-text-muted-color)">
          Numbers that reflect the confidence our users place in AzaBank.
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div v-for="stat in stats" :key="stat.label" class="flex flex-col gap-2">
          <span class="text-5xl font-black" style="color: var(--p-primary-color)">
            {{ stat.value }}
          </span>
          <span class="text-sm font-medium" style="color: var(--p-text-muted-color)">
            {{ stat.label }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
