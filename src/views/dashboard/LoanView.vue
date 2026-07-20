<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { IconChevronLeft, IconCancel } from '@/components/icons'

const router = useRouter()
const isLoading = ref(true)

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
  }, 5000)
})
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
      <h1 class="text-base font-bold text-primary">Loan</h1>
    </div>

    <div class="mt-10 flex flex-col items-center justify-center gap-3 text-center">
      <ProgressSpinner v-if="isLoading" />
      <template v-else>
        <IconCancel :size="60" stroke="var(--p-red-500)" />
        <p class="text-lg font-medium">Service unavailable in your region</p>
      </template>
    </div>
  </main>
</template>
