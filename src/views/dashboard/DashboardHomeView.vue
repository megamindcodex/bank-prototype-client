<script setup>
import { inject, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import { useAccountStore } from '@/stores/accountStore'
import SkeletonDashboard from '@/components/skeletons/skeleton-Dashboard.vue'
import AccountCarousel from '@/components/AccountCarousel.vue'
import QuickActions from '@/components/QuickActions.vue'

const dashboardDataLoading = inject('dashboardDataLoading')

const userStore = useUserStore()
const { userData } = storeToRefs(userStore)

const accountStore = useAccountStore()
const { accounts, transactions, getTransactionHistorysRequest } = storeToRefs(accountStore)
</script>

<template>
  <SkeletonDashboard v-if="dashboardDataLoading" />

  <main v-else class="flex flex-col gap-3">
    <!-- <h1 class="text-lg font-semibold">Dashboard</h1> -->
    <div class="w-full flex flex-col">
      <div class="flex justify-end pr-[4%]">
        <RouterLink to="/dashboard/transactions" class="text-(--p-primary-color) justify-self-end">
          <span class="text-right underline">View Transactions</span>
        </RouterLink>
      </div>
      <AccountCarousel />
    </div>
    <QuickActions />
  </main>
</template>