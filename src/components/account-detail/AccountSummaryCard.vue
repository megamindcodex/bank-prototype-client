<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { IconEye, IconEyeSlash, IconCopy } from '@/components/icons'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'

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

const accountLabel = computed(() => accountTypeLabels[props.account.accountType] ?? props.account.accountType)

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
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500">
          {{ accountLabel }}
        </p>
        <p
          class="text-[34px] font-bold leading-tight mt-1.5"
          :class="account.balance < 0 ? 'text-red-600' : 'text-primary'"
        >
          {{ formattedBalance }}
        </p>
      </div>
      <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-500/15 text-teal-600 shrink-0">
        {{ account.status }}
      </span>
    </div>

    <div class="h-px bg-surface-200 my-4"></div>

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
        <label class="block text-[11px] font-semibold uppercase tracking-wide text-surface-500 mb-0.5">
          Currency
        </label>
        <span class="text-sm font-semibold">{{ account.currency }}</span>
      </div>

      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wide text-surface-500 mb-0.5">
          Opened
        </label>
        <span class="text-sm font-semibold">{{ openedDate }}</span>
      </div>
    </div>

    <div class="flex gap-6 mt-4">
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wide text-surface-500 mb-0.5">
          Money in
        </label>
        <span class="text-[15px] font-bold text-green-600">{{ formattedMoneyIn }}</span>
      </div>
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wide text-surface-500 mb-0.5">
          Money out
        </label>
        <span class="text-[15px] font-bold text-red-600">{{ formattedMoneyOut }}</span>
      </div>
    </div>
  </div>
</template>
