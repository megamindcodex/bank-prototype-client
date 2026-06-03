<script setup>
import Skeleton from 'primevue/skeleton'
</script>

<template>
  <div class="w-full flex flex-col p-2 max-w-sm sm:max-w-none">
    <div v-for="n in 6" :key="n" class="w-full flex gap-4 items-center p-4">
      <!-- icon -->
      <Skeleton shape="circle" size="1.25rem" class="shrink-0" />
      <!-- description + date -->
      <div class="flex flex-col gap-2 flex-1 sm:flex-row sm:justify-between sm:gap-8">
        <Skeleton width="100%" height="1.25rem" />
        <Skeleton width="35%" height="1rem" class="" />
      </div>
    </div>
  </div>
</template>
