<script setup>
import { IconDollar, IconArrowUpLeft, IconTransfer } from '@/components/icons'
import { useTransactionDescription } from '@/composables/useTransactionDescription'

defineProps({
  transactions: { type: Array, default: () => [] },
})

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
  <section class="px-4 pt-5">
    <div class="flex items-center justify-between mb-2.5">
      <h2 class="text-sm font-bold text-primary">Transactions</h2>
      <RouterLink to="/dashboard/transactions" class="text-xs font-semibold text-primary-hover hover:underline">
        View all
      </RouterLink>
    </div>

    <div v-if="transactions.length > 0" class="bg-white dark:bg-[--p-surface-800] rounded-lg border border-surface-200 overflow-hidden">
      <div
        v-for="trx in transactions"
        :key="trx._id"
        class="flex items-center gap-3 px-3.5 py-3 border-b border-surface-200 last:border-b-0"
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
      </div>
    </div>

    <div v-else class="text-center py-8 text-sm text-surface-500 border border-surface-200 rounded-lg">
      No transactions yet for this account.
    </div>
  </section>
</template>
