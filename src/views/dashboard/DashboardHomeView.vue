<script setup>
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import SkeletonDashboard from '@/components/skeletons/skeleton-Dashboard.vue'
import DashboardGreeting from '@/components/dashboard/DashboardGreeting.vue'
import OverviewMetrics from '@/components/dashboard/OverviewMetrics.vue'
import RecentTransactionsCard from '@/components/dashboard/RecentTransactionsCard.vue'
import AccountsOverview from '@/components/dashboard/AccountsOverview.vue'
import QuickActions from '@/components/QuickActions.vue'

const isLoading = ref(true)
const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { getAccountsRequest, getTransactionHistoriesRequest, getPortfolioSummaryRequest } =
  accountStore
const { transactionHistories } = storeToRefs(accountStore)

onMounted(async () => {
  try {
    await getAccountsRequest()
    await getTransactionHistoriesRequest({ limit: 10 })
    await getPortfolioSummaryRequest()
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <main class="w-full min-h-screen pb-24 md:pb-8">
    <SkeletonDashboard v-if="isLoading" />

    <div v-else class="flex flex-col gap-4">
      <DashboardGreeting />

      <section class="px-4">
        <OverviewMetrics />
      </section>

      <div class="bg-white dark:bg-[--p-surface-800] rounded-lg mx-4 py-4">
        <QuickActions />
      </div>

      <RecentTransactionsCard :transactions="transactionHistories" />

      <AccountsOverview />
    </div>
  </main>
</template>
