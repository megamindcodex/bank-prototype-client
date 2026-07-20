<script setup>
import { useRouter } from 'vue-router'
import { IconChevronLeft } from '@/components/icons'

const router = useRouter()
</script>

<template>
  <main class="w-full max-w-xl mx-auto min-h-screen pb-24 md:pb-8">
    <div class="flex items-center gap-3 px-4 pt-4 pb-2">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="router.back()"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">Notifications</h1>
    </div>

    <div class="px-4 pt-2">
      <p class="text-sm text-surface-500">Notifications coming soon.</p>
    </div>
  </main>
</template>
