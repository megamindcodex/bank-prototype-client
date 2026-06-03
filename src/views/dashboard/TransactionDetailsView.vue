<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import SkeletonTransactionDetails from '@/components/skeletons/skeleton-TransactionDetails.vue'

const accountStore = useAccountStore()
const { getTransactionDetailsRequest } = accountStore
const { transactionDetails } = storeToRefs(accountStore)

const { handleError } = useErrorHandler()
const route = useRoute()
const isLoadingTransactionDetails = ref(false)

const transferDescription = computed(() => {
  if (!transactionDetails.value) return ''
  const { type, amount, currency, sender, receiver } = transactionDetails.value
  if (type === 'DEBIT') return `You sent $${amount} ${currency} to account ${sender.name}`
  return `You received $${amount} ${currency} from ${receiver.name}`
})

const statusSeverity = (status) => {
  if (status === 'COMPLETED') return 'success'
  if (status === 'PENDING') return 'warn'
  if (status === 'FAILED') return 'danger'
  return 'secondary'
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

onMounted(async () => {
  await loadTransactionDetails()
  console.log('Loaded transaction details:', transactionDetails.value) // Debug log for loaded details
})
</script>

<template>
  <!-- <main class="w-full flex "> -->
  <div class="w-full p-4 flex flex-col gap-6 max-w-2xl">
    <SkeletonTransactionDetails v-if="isLoadingTransactionDetails" />

    <template v-else-if="transactionDetails">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div class="flex flex-col gap-1">
          <span class="text-xs text-surface-400">{{ transactionDetails.id }}</span>
        </div>
        <Tag
          :value="transactionDetails.status"
          :severity="statusSeverity(transactionDetails.status)"
        />
      </div>

      <Divider />

      <!-- Amount -->
      <div class="flex flex-col items-center gap-2 py-2">
        <span class="text-sm text-surface-400">Amount</span>
        <span
          class="text-4xl font-bold"
          :class="transactionDetails.type === 'DEBIT' ? 'text-red-500' : 'text-green-500'"
        >
          {{ transactionDetails.type === 'DEBIT' ? '-' : '+' }}${{ transactionDetails.amount }}
          {{ transactionDetails.currency }}
        </span>
        <p class="text-surface-500 text-sm">{{ transferDescription }}</p>
      </div>

      <Divider />

      <!-- Details -->
      <div class="flex flex-col gap-3">
        <h2 class="font-semibold text-surface-700">Details</h2>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Type</span>
          <Tag
            :value="transactionDetails.type"
            :severity="transactionDetails.type === 'DEBIT' ? 'danger' : 'success'"
          />
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Currency</span>
          <span class="font-medium">{{ transactionDetails.currency }}</span>
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Description</span>
          <span class="font-medium">{{ transactionDetails.description ?? '—' }}</span>
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Effective Date</span>
          <span class="font-medium">{{ formatDate(transactionDetails.effectiveDate) }}</span>
        </div>

        <div class="flex justify-between text-sm">
          <span class="text-surface-400">Created At</span>
          <span class="font-medium">{{ formatDate(transactionDetails.createdAt) }}</span>
        </div>
      </div>

      <Divider />

      <!-- Status History -->
      <div class="flex flex-col gap-3">
        <h2 class="font-semibold text-surface-700">Status History</h2>

        <div
          v-for="entry in transactionDetails.statusHistory"
          :key="entry.id"
          class="flex items-start justify-between text-sm py-2 border-b border-surface-100 last:border-0"
        >
          <div class="flex flex-col gap-1">
            <Tag :value="entry.status" :severity="statusSeverity(entry.status)" />
            <span class="text-surface-400 text-xs mt-1">{{ entry.note }}</span>
          </div>
          <span class="text-surface-400 text-xs">{{ formatDate(entry.changedAt) }}</span>
        </div>
      </div>
    </template>
  </div>
  <!-- </main> -->
</template>
