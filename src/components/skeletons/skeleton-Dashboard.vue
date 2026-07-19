<script setup>
import Skeleton from 'primevue/skeleton'
</script>

<template>
  <div class="w-full flex flex-col gap-2">
    <!-- AccountWidget skeleton -->
    <div class="w-full p-4">
      <div class="flex flex-col gap-6 py-6 px-4 bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-xl">
        <div class="w-full flex justify-between items-center">
          <div class="flex items-center gap-2">
            <Skeleton width="9rem" height="1.25rem" />
            <Skeleton shape="circle" size="1.25rem" />
          </div>
          <Skeleton width="6rem" height="1rem" />
        </div>
        <div class="flex justify-between items-end">
          <Skeleton width="8rem" height="1.75rem" />
          <div class="flex items-center gap-1">
            <Skeleton width="7rem" height="1rem" />
            <Skeleton shape="circle" size="1.25rem" />
          </div>
        </div>
      </div>
    </div>

    <!-- QuickActions skeleton -->
    <div class="flex gap-3 w-full px-4">
      <Skeleton width="100%" height="3rem" class="flex-1" />
      <Skeleton width="100%" height="3rem" class="flex-1" />
      <Skeleton width="100%" height="3rem" class="flex-1" />
    </div>

    <!-- Recent Transactions skeleton -->
    <div class="flex flex-col gap-2 p-2 mt-2">
      <div class="flex justify-between items-center px-2">
        <Skeleton width="9rem" height="0.875rem" />
        <Skeleton width="4rem" height="0.875rem" />
      </div>
      <div class="flex flex-col">
        <div v-for="n in 5" :key="n" class="w-full flex justify-between items-center p-4">
          <div class="flex flex-col gap-2">
            <Skeleton width="12rem" height="0.875rem" />
            <Skeleton width="5rem" height="0.75rem" />
          </div>
          <Skeleton shape="circle" size="1.125rem" />
        </div>
      </div>
    </div>
  </div>
</template>
