<script setup>
import Skeleton from 'primevue/skeleton'
</script>

<template>
  <main class="p-6 flex flex-col gap-6">
    <!-- Greeting -->
    <div class="flex flex-col gap-2">
      <Skeleton width="30%" height="1.75rem" />
      <Skeleton width="20%" height="1rem" />
    </div>

    <!-- Summary cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div v-for="n in 3" :key="n" class="flex flex-col gap-3 p-4 rounded-xl border border-surface-200">
        <Skeleton width="40%" height="0.875rem" />
        <Skeleton width="60%" height="2rem" />
        <Skeleton width="50%" height="0.75rem" />
      </div>
    </div>

    <!-- Recent transactions -->
    <div class="flex flex-col gap-3">
      <Skeleton width="25%" height="1.25rem" />
      <div v-for="n in 5" :key="n" class="flex items-center justify-between py-3 border-b border-surface-100">
        <div class="flex items-center gap-3">
          <Skeleton shape="circle" size="2.5rem" />
          <div class="flex flex-col gap-1">
            <Skeleton width="8rem" height="0.875rem" />
            <Skeleton width="5rem" height="0.75rem" />
          </div>
        </div>
        <Skeleton width="4rem" height="0.875rem" />
      </div>
    </div>
  </main>
</template>
