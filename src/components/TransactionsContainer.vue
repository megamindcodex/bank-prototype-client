<script setup>
import { useAccountStore } from '@/stores/accountStore'
import { storeToRefs } from 'pinia'
import { IconArrowDownRight, IconArrowUpLeft } from '@/components/icons'

const accountStore = useAccountStore()
const { transactionHistories } = storeToRefs(accountStore)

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
  <div class="flex flex-col p-2 w-full max-w-sm sm:max-w-none mx-auto">
    <div v-if="transactionHistories.length > 0" class="flex flex-col gap-2">
      <RouterLink
        v-for="trx in transactionHistories"
        :ripple="false"
        :key="trx.id"
        :to="`/dashboard/transactions/${trx.id}`"
        class="w-full flex place-content-center"
      >
        <div
          class="w-full flex justify-between p-4 sm:gap-12 sm:justify-between sm:max-w-lg hover:bg-mist-700"
        >
          <div class="flex flex-col gap-1 min-w-0 md:flex-row-reverse sm:justify-between sm:gap-8">
            <span class="text-sm text-mist-400 sm:text-xl">{{
              formatDate(trx.effectiveDate)
            }}</span>
            <span class="truncate capitalize text-lg sm:text-xl">{{
              formatTransactionDescription(trx)
            }}</span>
          </div>

          <div class="flex items-center">
            <IconArrowUpLeft
              v-if="trx.type === 'DEBIT'"
              :size="20"
              :strokeWidth="1.5"
              class="text-orange-500"
            />
            <IconArrowDownRight v-else :size="20" :strokeWidth="1.5" class="text-green-500" />
          </div>
        </div>
      </RouterLink>
    </div>

    <!-- No Transactions Message -->
    <div v-else class="w-full h-80 flex items-center border-2 border-mist-500 rounded-md">
      <span class="flex items-center text-center text-xl p-4 text-mist-500">
        Transaction history will be displayed here.
      </span>
    </div>
  </div>
</template>
