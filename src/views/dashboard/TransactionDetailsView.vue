<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import SkeletonTransactionDetails from '@/components/skeletons/skeleton-TransactionDetails.vue'
import { IconChevronLeft } from '@/components/icons'
import { useTransactionDescription } from '@/composables/useTransactionDescription'

const accountStore = useAccountStore()
const { getTransactionDetailsRequest } = accountStore
const { transactionDetails } = storeToRefs(accountStore)

const { handleError } = useErrorHandler()
const { getTransactionDescription } = useTransactionDescription()
const route = useRoute()
const router = useRouter()
const isLoadingTransactionDetails = ref(false)

const transferDescription = computed(() => getTransactionDescription(transactionDetails.value))

function formatAmount(trx) {
  return (trx.amount / 100).toLocaleString('en-US', { style: 'currency', currency: trx.currency })
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString()
}

async function loadTransactionDetails() {
  try {
    isLoadingTransactionDetails.value = true
    await getTransactionDetailsRequest(route.params.transactionId)
  } catch (err) {
    handleError(err)
  } finally {
    isLoadingTransactionDetails.value = false
  }
}

onMounted(loadTransactionDetails)
</script>

<template>
  <div
    class="w-full p-4 pb-24 md:pb-8 flex flex-col gap-6 max-w-2xl bg-white dark:bg-[--p-surface-800] rounded-xl"
  >
    <div class="flex items-center gap-3">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="router.back()"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">Transaction Details</h1>
    </div>

    <SkeletonTransactionDetails v-if="isLoadingTransactionDetails" />

    <template v-else-if="transactionDetails">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div class="flex flex-col gap-1">
          <span class="text-xs text-surface-400">{{ transactionDetails.transactionRef }}</span>
        </div>
        <Tag :value="transactionDetails.type" severity="info" />
      </div>

      <Divider />

      <!-- Amount -->
      <div class="flex flex-col items-center gap-2 py-2">
        <span class="text-sm text-surface-400">Amount</span>
        <span
          class="text-4xl font-bold"
          :class="transactionDetails.direction === 'DEBIT' ? 'text-red-500' : 'text-green-500'"
        >
          {{ transactionDetails.direction === 'DEBIT' ? '-' : '+'
          }}{{ formatAmount(transactionDetails) }}
        </span>
        <p class="text-surface-500 text-sm">{{ transferDescription }}</p>
      </div>

      <Divider />

      <!-- Details -->
      <div class="flex flex-col gap-3">
        <h2 class="font-semibold text-surface-700">Details</h2>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Direction</span>
          <Tag
            :value="transactionDetails.direction"
            :severity="transactionDetails.direction === 'DEBIT' ? 'danger' : 'success'"
          />
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Currency</span>
          <span class="font-medium">{{ transactionDetails.currency }}</span>
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">{{
            transactionDetails.direction === 'CREDIT' ? 'From' : 'To'
          }}</span>
          <span class="font-medium">
            {{
              transactionDetails.direction === 'CREDIT'
                ? transactionDetails.senderAccountName
                : transactionDetails.receiverAccountName
            }}
          </span>
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Balance before</span>
          <span class="font-medium">
            {{
              (transactionDetails.balanceBefore / 100).toLocaleString('en-US', {
                style: 'currency',
                currency: transactionDetails.currency,
              })
            }}
          </span>
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Balance after</span>
          <span class="font-medium">
            {{
              (transactionDetails.balanceAfter / 100).toLocaleString('en-US', {
                style: 'currency',
                currency: transactionDetails.currency,
              })
            }}
          </span>
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Posted at</span>
          <span class="font-medium">{{ formatDate(transactionDetails.postedAt) }}</span>
        </div>
      </div>
    </template>
  </div>
</template>
