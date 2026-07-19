<script setup>
import { useAccountStore } from '@/stores/accountStore'
import { storeToRefs } from 'pinia'
import { IconDollar, IconArrowUpLeft, IconTransfer } from '@/components/icons'
import { useTransactionDescription } from '@/composables/useTransactionDescription'

const accountStore = useAccountStore()
const { transactionHistories } = storeToRefs(accountStore)
const { getTransactionDescription } = useTransactionDescription()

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
  <div class="w-full">
    <div
      v-if="transactionHistories.length > 0"
      class="bg-white dark:bg-[--p-surface-800] rounded-lg border border-surface-200 overflow-hidden"
    >
      <RouterLink
        v-for="trx in transactionHistories"
        :key="trx._id"
        :to="`/dashboard/transactions/${trx._id}`"
        class="flex items-center gap-3 px-3.5 py-3 border-b border-surface-200 last:border-b-0 hover:bg-surface-50"
      >
        <div
          class="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center shrink-0 bg-primary/10 text-primary"
        >
          <component :is="typeIcon[trx.type]" v-if="typeIcon[trx.type]" :size="18" />
        </div>

        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold truncate">{{ getTransactionDescription(trx) }}</p>
          <p class="text-xs text-surface-500 mt-0.5">{{ formatDate(trx.postedAt) }}</p>
        </div>

        <div class="text-right shrink-0">
          <p class="text-sm font-bold" :class="trx.direction === 'CREDIT' ? 'text-green-600' : 'text-red-600'">
            {{ formatAmount(trx) }}
          </p>
        </div>
      </RouterLink>
    </div>

    <!-- No Transactions Message -->
    <div v-else class="text-center py-8 text-sm text-surface-500 border border-surface-200 rounded-lg">
      Transaction history will be displayed here.
    </div>
  </div>
</template>
