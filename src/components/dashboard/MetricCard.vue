<script setup>
defineProps({
  label: { type: String, required: true },
  amount: { type: String, required: true },
  icon: { type: [Object, Function], default: null }, // icon component from @/components/icons
  change: { type: String, default: '' },
  changeType: { type: String, default: 'positive' }, // 'positive' | 'negative'
  variant: { type: String, default: 'metric' }, // 'metric' | 'balance'
  fullWidth: { type: Boolean, default: false },
})
</script>

<template>
  <div
    class="bg-white dark:bg-[--p-surface-800] rounded-lg shadow-sm p-4"
    :class="{ 'col-span-2': fullWidth }"
  >
    <div class="flex items-start justify-between gap-2 mb-2.5">
      <p class="text-xs font-medium text-surface-500">{{ label }}</p>
      <span
        class="w-7 h-7 rounded-full border border-surface-200 flex items-center justify-center text-primary shrink-0"
      >
        <component :is="icon" v-if="icon" :size="14" />
      </span>
    </div>

    <p v-if="variant === 'balance'" class="text-2xl font-bold text-center whitespace-nowrap">
      {{ amount }}
    </p>
    <template v-else>
      <p
        v-if="change"
        class="text-xs font-semibold mb-1"
        :class="changeType === 'positive' ? 'text-green-600' : 'text-red-600'"
      >
        {{ change }}
      </p>
      <p class="text-lg font-bold">{{ amount }}</p>
    </template>
  </div>
</template>
