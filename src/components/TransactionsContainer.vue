<script setup>
import { ref, onMounted, watch } from 'vue'
import { useAccountStore } from '@/stores/accountStore'
import { storeToRefs } from 'pinia'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { useRoute } from 'vue-router'

import skeletonTransactionsContainer from './skeletons/skeleton-TransactionsContainer.vue'

const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { getTransactionHistoriesRequest } = accountStore
const { accounts, transactionHistories } = storeToRefs(accountStore)

const props = defineProps({
  currentAccount: {
    type: Object,
    default: null,
  },
})

function formatTransactionDescription(trx) {
  if (trx.type === 'CREDIT') return `Received from ${trx.senderName}`
  if (trx.type === 'DEBIT') return `Sent to ${trx.receiverName}`
  return `Transaction ${trx.id}`
}

function formatDate(dateString) {
  const date = new Date(dateString)

  const formated = `${String(date.getDate()).padStart(2, '0')}/${String(
    date.getMonth() + 1
  ).padStart(2, '0')}/${String(date.getFullYear()).slice(-2)}`

  //   console.log('formated: ', formated)
  return formated
}

// console.log('TransactionsContainer props: ', props.currentAccount)

const isLoadingTransactions = ref(false)

async function loadTransactions(accountId) {
  try {
    isLoadingTransactions.value = true
    await getTransactionHistoriesRequest(accountId)
    // console.log(transactionHistories.value)
  } catch (err) {
    console.error(err.message)
    handleError(err)
  } finally {
    isLoadingTransactions.value = false
  }
}

watch(
  () => props.currentAccount,
  async (newAccount) => {
    if (newAccount?.id) {
      await loadTransactions(newAccount.id)
      console.log('transactionHistories after load: ', transactionHistories.value) // Debug log for loaded transactions
    }
  },
  { immediate: true }
)

// onMounted(async () => {
//   if (props.currentAccount?.id) {
//     loadTransactions(props.currentAccount.id)
//   }
// })
</script>

<template>
  <div class="w-full flex flex-col items-center">
    <div v-if="transactionHistories.length > 0 && !isLoadingTransactions" class="flex flex-col">
      <RouterLink
        v-for="trx in transactionHistories"
        :ripple="false"
        :key="trx.id"
        :to="`/dashboard/transactions/${trx.id}`"
      >
        <div class="flex gap-2 justify-between p-4 bg-mist-800">
          <div class="flex items-center"><span class="">Icon</span></div>
          <div class="flex flex-col gap-1 min-w-0">
            <span class="truncate capitalize">{{ formatTransactionDescription(trx) }}</span>
            <span class="text-sm">{{ formatDate(trx.createdAt) }}</span>
          </div>
          <div class="flex gap-2 flex-col justify-between">
            <span class="text-end align-bottom text-lg">${{ trx.amount }}</span>
          </div>
        </div>
      </RouterLink>
    </div>

    <!-- No Transactions Message -->
    <div
      v-if="transactionHistories.length === 0 && !isLoadingTransactions"
      class="w-[90%] h-80 flex items-center border-2 border-mist-500 rounded-md"
    >
      <span class="flex items-center text-center text-xl p-4 text-mist-500"
        >Transaction history will be displayed here.</span
      >
    </div>
    <skeletonTransactionsContainer v-if="isLoadingTransactions" />
  </div>
</template>