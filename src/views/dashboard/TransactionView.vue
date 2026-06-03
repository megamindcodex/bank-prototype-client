<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import SkeletonTransactionsContainer from '@/components/skeletons/skeleton-TransactionsContainer.vue'
import TransactionsContainer from '@/components/TransactionsContainer.vue'

const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { getAccountsRequest, getTransactionHistoriesRequest } = accountStore
const { accounts } = storeToRefs(accountStore)

const isLoading = ref(true)

async function handle_getTransactionHistoriesRequest() {
  try {
    if (!accounts.value.length) {
      await getAccountsRequest()
    }
    await getTransactionHistoriesRequest(accounts.value[0].id)
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(handle_getTransactionHistoriesRequest)
</script>

<template>
  <main class="w-full flex flex-col items-center">
    <SkeletonTransactionsContainer v-if="isLoading" />
    <TransactionsContainer v-else />
  </main>
</template>
