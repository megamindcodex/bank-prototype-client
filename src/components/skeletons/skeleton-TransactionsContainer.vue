<script setup>
import Skeleton from 'primevue/skeleton'
</script>

<template>
  <div class="w-full bg-white dark:bg-[--p-surface-800] rounded-lg border border-surface-200 overflow-hidden">
    <div
      v-for="n in 6"
      :key="n"
      class="flex items-center gap-3 px-3.5 py-3 border-b border-surface-200 last:border-b-0"
    >
      <Skeleton shape="circle" size="38px" class="shrink-0" />
      <div class="flex flex-col gap-2 flex-1">
        <Skeleton width="60%" height="0.875rem" />
        <Skeleton width="30%" height="0.75rem" />
      </div>
      <Skeleton width="4rem" height="0.875rem" />
    </div>
  </div>
</template>
