<script setup>
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { IconArrowDownRight, IconArrowUpLeft } from '@/components/icons'
import SkeletonDashboard from '@/components/skeletons/skeleton-Dashboard.vue'
import AccountWidget from '@/components/AccountWidget.vue'
import QuickActions from '@/components/QuickActions.vue'

const isLoading = ref(true)
const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { getAccountsRequest, getTransactionHistoriesRequest } = accountStore
const { accounts, transactionHistories } = storeToRefs(accountStore)

const recentTransactions = computed(() => transactionHistories.value.slice(0, 5))

onMounted(async () => {
  try {
    await getAccountsRequest()
    await getTransactionHistoriesRequest(accounts.value[0].id)
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
})

function formatTransactionDescription(trx) {
  if (trx.type === 'CREDIT') return `Received $${trx.amount} from ${trx.senderName}`
  if (trx.type === 'DEBIT') return `Sent ${trx.amount} to ${trx.receiverName}`
  return `Transaction ${trx.id}`
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(
    2,
    '0'
  )}/${String(date.getFullYear()).slice(-2)}`
}
</script>

<template>
  <main class="w-full flex max-w-4xl">
    <SkeletonDashboard v-if="isLoading" />

    <div v-else class="w-full flex flex-col gap-2">
      <AccountWidget />
      <QuickActions />

      <!-- Recent Transactions -->
      <section class="w-full flex flex-col gap-2 p-2 mt-4">
        <div class="flex justify-between items-center px-2">
          <span class="text-sm font-semibold uppercase tracking-widest text-mist-400"
            >Recent Transactions</span
          >
          <RouterLink
            to="/dashboard/transactions"
            class="text-(--p-primary-color) text-sm underline"
          >
            View all
          </RouterLink>
        </div>

        <div v-if="recentTransactions.length > 0" class="w-full flex flex-col">
          <RouterLink
            v-for="trx in recentTransactions"
            :key="trx.id"
            :to="`/dashboard/transactions/${trx.id}`"
            class="w-full flex place-content-center"
          >
            <div class="w-full flex justify-between p-4 sm:max-w-lg hover:bg-mist-700">
              <div
                class="flex flex-col gap-1 min-w-0 md:flex-row-reverse sm:justify-between sm:gap-8"
              >
                <span class="text-sm text-mist-400">{{ formatDate(trx.effectiveDate) }}</span>
                <span class="truncate capitalize text-sm">{{
                  formatTransactionDescription(trx)
                }}</span>
              </div>
              <div class="flex items-center">
                <IconArrowUpLeft
                  v-if="trx.type === 'DEBIT'"
                  :size="18"
                  :strokeWidth="1.5"
                  class="text-orange-500"
                />
                <IconArrowDownRight v-else :size="18" :strokeWidth="1.5" class="text-green-500" />
              </div>
            </div>
          </RouterLink>
        </div>

        <div
          v-else
          class="w-full h-24 flex items-center justify-center border border-mist-600 rounded-md"
        >
          <span class="text-sm text-mist-500">No recent transactions.</span>
        </div>
      </section>
    </div>
  </main>
</template>
