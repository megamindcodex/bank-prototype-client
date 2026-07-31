<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { IconEye, IconEyeSlash, IconCopy, IconWarnSquare } from '@/components/icons'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'

import Badge from 'primevue/badge'

const props = defineProps({
  account: { type: Object, required: true },
})

const accountStore = useAccountStore()
const { getAccountSummaryRequest } = accountStore
const { accountSummaries } = storeToRefs(accountStore)
const { handleError } = useErrorHandler()

const accountTypeLabels = {
  CHECKING: 'Checking',
  SAVINGS: 'Savings',
  STOCKS: 'Stocks',
  LOAN: 'Loan',
}

// const accountStatusBadges = {
//   ACTIVE: 'p-badge-bg-teal-500/15 p-badge-text-teal-600',
//   INACTIVE: 'p-badge-bg-surface-200 p-badge-text-surface-500',
//   CLOSED: 'p-badge-bg-red-500/15 p-badge-text-red-600',
// }

const accountStatusBadges = {
  ACTIVE: {
    text: 'ACTIVE',
    textColor: '#0f766e',
    bg: 'rgba(20,184,166,0.15)',
  },
  FLAGGED: {
    text: 'FLAGGED',
    textColor: '#ca8a04',
    bg: 'rgba(234,179,8,0.15)',
  },
  FROZEN: {
    text: 'SUSPENDED',
    textColor: '#dc2626',
    bg: 'rgba(239,68,68,0.15)',
  },
}
const accountLabel = computed(
  () => accountTypeLabels[props.account.accountType] ?? props.account.accountType
)

const isRevealed = ref(false)
const isCopied = ref(false)

const maskedAccountNo = computed(() => `••••${props.account.accountNo.slice(-4)}`)

const formattedBalance = computed(() =>
  (props.account.balance / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: props.account.currency,
  })
)

const openedDate = computed(() =>
  new Date(props.account.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
)

function toggleReveal() {
  isRevealed.value = !isRevealed.value
}

async function copyAccountNo() {
  await navigator.clipboard.writeText(props.account.accountNo)
  isCopied.value = true
  setTimeout(() => (isCopied.value = false), 1500)
}

const summary = computed(() => accountSummaries.value[props.account.accountNo] ?? null)

function formatSummaryAmount(minorUnits) {
  return (minorUnits / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: props.account.currency,
  })
}

const formattedMoneyIn = computed(() =>
  summary.value ? formatSummaryAmount(summary.value.moneyIn) : '—'
)
const formattedMoneyOut = computed(() =>
  summary.value ? formatSummaryAmount(summary.value.moneyOut) : '—'
)

onMounted(async () => {
  try {
    await getAccountSummaryRequest(props.account.accountNo)
  } catch (err) {
    handleError(err)
  }
})
</script>

<template>
  <div class="px-5 py-6 border-b border-surface-200">
    <div class="flex flex-col items-start justify-between gap-3">
      <div class="flex w-full justify-between">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500">
          {{ accountLabel }}
        </p>
        <Badge
          :value="accountStatusBadges[account.status].text"
          :style="{
            background: accountStatusBadges[account.status].bg,
            color: accountStatusBadges[account.status].textColor,
          }"
        />
      </div>
      <p
        class="text-[34px] font-bold leading-tight mt-1.5"
        :class="account.balance < 0 ? 'text-red-600' : 'text-primary'"
      >
        {{ formattedBalance }}
      </p>
    </div>

    <div class="h-px bg-surface-200 my-4"></div>

    <div v-if="account.status === 'FROZEN'" class="flex flex-col w-full">
      <Message severity="error" variant="simple" size="small" class="w-full">
        <template #icon>
          <IconWarnSquare />
        </template>
        <span class="text-[11px] sm:text-sm">transfer operations suspended in this account</span>
      </Message>
      <span class="text-[10px] text-red-500">chat customer support to appeal if this is wrong</span>
    </div>
    <div v-if="account.status === 'FROZEN'" class="h-px bg-surface-200 my-4"></div>

    <div class="grid grid-cols-2 gap-x-3 gap-y-3.5">
      <div>
        <div class="flex items-center gap-1.5 mb-0.5">
          <label class="text-[11px] font-semibold uppercase tracking-wide text-surface-500">
            Account number
          </label>
          <button
            type="button"
            class="text-surface-500 shrink-0"
            :aria-label="isRevealed ? 'Hide' : 'Show'"
            @click="toggleReveal"
          >
            <IconEyeSlash v-if="isRevealed" :size="13" />
            <IconEye v-else :size="13" />
          </button>
          <button
            type="button"
            class="shrink-0"
            :class="isCopied ? 'text-teal-600' : 'text-surface-500'"
            aria-label="Copy"
            @click="copyAccountNo"
          >
            <IconCopy :size="13" :stroke-width="1.8" />
          </button>
        </div>
        <span class="text-sm font-semibold tabular-nums">
          {{ isRevealed ? account.accountNo : maskedAccountNo }}
        </span>
      </div>

      <div>
        <label
          class="block text-[11px] font-semibold uppercase tracking-wide text-surface-500 mb-0.5"
        >
          Currency
        </label>
        <span class="text-sm font-semibold">{{ account.currency }}</span>
      </div>

      <div>
        <label
          class="block text-[11px] font-semibold uppercase tracking-wide text-surface-500 mb-0.5"
        >
          Opened
        </label>
        <span class="text-sm font-semibold">{{ openedDate }}</span>
      </div>
    </div>

    <div class="flex gap-6 mt-4">
      <div>
        <label
          class="block text-[11px] font-semibold uppercase tracking-wide text-surface-500 mb-0.5"
        >
          Money in
        </label>
        <span class="text-[15px] font-bold text-green-600">{{ formattedMoneyIn }}</span>
      </div>
      <div>
        <label
          class="block text-[11px] font-semibold uppercase tracking-wide text-surface-500 mb-0.5"
        >
          Money out
        </label>
        <span class="text-[15px] font-bold text-red-600">{{ formattedMoneyOut }}</span>
      </div>
    </div>
  </div>
</template>
