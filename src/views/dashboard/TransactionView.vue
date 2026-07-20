<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import SkeletonTransactionsContainer from '@/components/skeletons/skeleton-TransactionsContainer.vue'
import TransactionsContainer from '@/components/TransactionsContainer.vue'
import { IconChevronLeft } from '@/components/icons'

const router = useRouter()
const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { getTransactionHistoriesRequest } = accountStore

const isLoading = ref(true)

async function handle_getTransactionHistoriesRequest() {
  try {
    await getTransactionHistoriesRequest()
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(handle_getTransactionHistoriesRequest)
</script>

<template>
  <main class="w-full max-w-xl mx-auto min-h-screen pt-4 pb-24 md:pb-8">
    <div class="flex items-center gap-3 px-4 pb-2">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="router.back()"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">Transactions</h1>
    </div>
    <SkeletonTransactionsContainer v-if="isLoading" />
    <TransactionsContainer v-else />
  </main>
</template>
