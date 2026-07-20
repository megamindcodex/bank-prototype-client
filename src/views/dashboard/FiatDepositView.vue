<script setup>
import { ref, onMounted } from 'vue'
import { IconCancel } from '@/components/icons'

const isLoading = ref(true)

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
  }, 5000)
})
</script>

<template>
  <main class="p-6 min-h-screen pb-24 md:pb-8">
    <!-- <h1 class="text-2xl font-semibold">Fiat Deposit</h1>
    <p class="text-mist-400 mt-2 text-sm">Fund your account using a bank card or bank transfer.</p> -->

    <div class="mt-10 flex flex-col items-center justify-center gap-3 text-center">
      <ProgressSpinner v-if="isLoading" />
      <template v-else>
        <IconCancel :size="60" stroke="var(--p-red-500)" />
        <p class="text-lg font-medium">Service unavailable in your region</p>
      </template>
    </div>
  </main>
</template>
