<script setup>
import { useAccountStore } from '@/stores/accountStore'
import { storeToRefs } from 'pinia'
import { onMounted, ref, computed, watch } from 'vue'

import AccountCarousel from '@/components/AccountCarousel.vue'
import TransactionsContainer from '@/components/TransactionsContainer.vue'

const accountStore = useAccountStore()
const { getTransactionHistoriesRequest } = accountStore
const { accounts, transactionHistories, totalTransactions } = storeToRefs(accountStore)

const currentPage = ref(0)
// const isLoadingTransactions = ref(false)

const currentAccount = computed(() => {
  // console.log('currentPage: ', currentPage.value)
  return accounts.value[currentPage.value] || null
})

async function onPageChange(page) {
  currentPage.value = page
  // console.log('page: ', page)
}
</script>

<template>
  <main class="flex flex-col">
    <!-- <span class="text-lg font-semibold pl-4 py-4">Transaction History</span> -->
    <div class="flex flex-col gap-3">
      <AccountCarousel @update:page="onPageChange" />
      <TransactionsContainer :currentAccount="currentAccount" />
    </div>
  </main>
</template>
