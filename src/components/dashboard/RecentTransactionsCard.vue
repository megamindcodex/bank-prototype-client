<script setup>
import { ref } from 'vue'
import { IconDollar, IconArrowUpLeft, IconTransfer, IconRefresh } from '@/components/icons'
import { useTransactionDescription } from '@/composables/useTransactionDescription'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'

defineProps({
  transactions: { type: Array, default: () => [] },
})

const { getTransactionDescription } = useTransactionDescription()
const { getTransactionHistoriesRequest } = useAccountStore()
const { handleError } = useErrorHandler()

const isReloading = ref(false)

async function handleReload() {
  isReloading.value = true
  try {
    await getTransactionHistoriesRequest({ limit: 10 })
  } catch (err) {
    handleError(err)
  } finally {
    isReloading.value = false
  }
}

const typeIcon = {
  DEPOSIT: IconDollar,
  WITHDRAW: IconArrowUpLeft,
  TRANSFER: IconTransfer,
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatAmount(trx) {
  const amount = (trx.amount / 100).toLocaleString('en-US', { style: 'currency', currency: trx.currency })
  return trx.direction === 'CREDIT' ? `+${amount}` : `-${amount}`
}
</script>

<template>
  <section class="px-4 pt-4">
    <div class="flex items-center justify-between mb-2.5">
      <h2 class="text-sm font-bold text-primary">Recent transactions</h2>
      <div class="flex items-center gap-3">
        <RouterLink to="/dashboard/transactions" class="text-xs font-semibold text-primary-hover hover:underline">
          See all
        </RouterLink>
        <button
          type="button"
          class="text-primary disabled:opacity-50"
          aria-label="Reload recent transactions"
          :disabled="isReloading"
          @click="handleReload"
        >
          <IconRefresh :size="14" :class="{ 'animate-spin': isReloading }" />
        </button>
      </div>
    </div>

    <div v-if="transactions.length > 0" class="bg-white dark:bg-[--p-surface-800] rounded-lg shadow-sm overflow-hidden">
      <RouterLink
        v-for="trx in transactions"
        :key="trx._id"
        :to="`/dashboard/transactions/${trx._id}`"
        class="flex items-center gap-3 px-4 py-3.5 border-b border-surface-200 last:border-b-0 hover:bg-surface-50"
      >
        <div
          class="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center shrink-0 bg-primary/10 text-primary"
        >
          <component :is="typeIcon[trx.type]" v-if="typeIcon[trx.type]" :size="18" />
        </div>

        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold truncate">{{ getTransactionDescription(trx) }}</p>
          <p class="text-xs text-surface-500">{{ formatDate(trx.postedAt) }}</p>
        </div>
        <span
          class="text-sm font-bold whitespace-nowrap"
          :class="trx.direction === 'CREDIT' ? 'text-green-600' : 'text-red-600'"
        >
          {{ formatAmount(trx) }}
        </span>
      </RouterLink>
    </div>

    <div v-else class="h-24 flex items-center justify-center border border-surface-200 rounded-lg">
      <span class="text-sm text-surface-500">No recent transactions.</span>
    </div>
  </section>
</template>
