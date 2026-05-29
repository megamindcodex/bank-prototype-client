<script setup>
import Skeleton from 'primevue/skeleton'
</script>

<template>
  <div class="p-4 flex flex-col gap-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div class="flex flex-col gap-2">
        <Skeleton width="16rem" height="0.75rem" />
        <Skeleton width="12rem" height="0.75rem" />
      </div>
      <Skeleton width="5rem" height="1.5rem" border-radius="1rem" />
    </div>

    <Skeleton width="100%" height="1px" />

    <!-- Amount -->
    <div class="flex flex-col items-center gap-2 py-4">
      <Skeleton width="5rem" height="0.75rem" />
      <Skeleton width="10rem" height="2.5rem" />
    </div>

    <Skeleton width="100%" height="1px" />

    <!-- Details -->
    <div class="flex flex-col gap-4">
      <Skeleton width="4rem" height="1rem" />
      <div v-for="n in 5" :key="n" class="flex justify-between">
        <Skeleton width="6rem" height="0.75rem" />
        <Skeleton width="8rem" height="0.75rem" />
      </div>
    </div>

    <Skeleton width="100%" height="1px" />

    <!-- Status History -->
    <div class="flex flex-col gap-4">
      <Skeleton width="7rem" height="1rem" />
      <div v-for="n in 2" :key="n" class="flex justify-between py-2">
        <div class="flex flex-col gap-2">
          <Skeleton width="5rem" height="1.5rem" border-radius="1rem" />
          <Skeleton width="9rem" height="0.75rem" />
        </div>
        <Skeleton width="8rem" height="0.75rem" />
      </div>
    </div>
  </div>
</template>
