<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useCurrencyInput } from 'vue-currency-input'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'
import { IconChevronLeft, IconArrowUpLeft } from '@/components/icons'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { useFormValidation } from '@/composables/useFormValidation'
import { withdrawSchema } from '@/schemas/withdrawSchema'
import { successToast } from '@/utils/toastService.js'
import { toCents } from '@/utils/currency.js'

const route = useRoute()
const router = useRouter()
const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { accounts } = storeToRefs(accountStore)
const { getAccountsRequest, checkSufficientBalance, withdrawRequest } = accountStore
const { errors, validate, setError } = useFormValidation(withdrawSchema)

const isLoading = ref(true)
const isSubmitting = ref(false)

const { inputRef: amountInputRef, numberValue: amount } = useCurrencyInput({
  currency: 'USD',
  currencyDisplay: 'hidden',
  precision: 2,
  autoDecimalDigits: false,
  hideGroupingSeparatorOnFocus: false,
})

const fromAccount = computed(() =>
  accounts.value.find((account) => account.accountNo === route.params.accountNumber)
)
// Withdrawals always land in the Checking account — there's no destination picker.
const toAccount = computed(() => accounts.value.find((account) => account.accountType === 'CHECKING'))

const formattedBalance = computed(() =>
  fromAccount.value
    ? (fromAccount.value.balance / 100).toLocaleString('en-US', {
        style: 'currency',
        currency: fromAccount.value.currency,
      })
    : ''
)

onMounted(async () => {
  try {
    if (!accounts.value.length) {
      await getAccountsRequest()
    }
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
})

async function handleWithdraw() {
  if (!validate({ amount: amount.value })) return

  const balanceMessage = checkSufficientBalance(fromAccount.value.accountNo, amount.value)
  if (balanceMessage) {
    setError('amount', balanceMessage)
    return
  }

  try {
    isSubmitting.value = true
    await withdrawRequest({
      fromAccountNo: fromAccount.value.accountNo,
      toAccountNo: toAccount.value.accountNo,
      amount: toCents(amount.value),
    })

    await getAccountsRequest()
    successToast('Withdrawal successful', 'Moved to your Checking account.')
    router.push(`/dashboard/account/${fromAccount.value.accountNo}`)
  } catch (err) {
    const code = err?.code

    if (code === 'VALIDATION_ERROR' && err.issues?.length) {
      err.issues.forEach(({ path, message }) => setError(path[0], message))
    } else if (code === 'INVALID_AMOUNT' || code === 'INSUFFICIENT_FUNDS') {
      setError('amount', err?.message)
    } else {
      handleError(err)
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="w-full max-w-xl mx-auto min-h-screen pb-24 md:pb-8">
    <div class="flex items-center gap-3 px-4 pt-4 pb-2">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="router.back()"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">Withdraw</h1>
    </div>

    <div v-if="isLoading" class="flex justify-center py-12">
      <ProgressSpinner />
    </div>

    <template v-else-if="fromAccount">
      <div class="flex flex-col items-center justify-center text-center px-4 pt-6 pb-8">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2">
          Available Balance
        </p>
        <p class="text-5xl font-bold text-primary">{{ formattedBalance }}</p>
      </div>

      <form class="flex flex-col gap-3.5 px-4" @submit.prevent="handleWithdraw">
        <div class="flex flex-col gap-1">
          <div
            class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4"
          >
            <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2.5">
              Amount
            </p>
            <div class="flex items-baseline gap-1">
              <span class="text-[22px] font-bold text-surface-400">$</span>
              <input
                ref="amountInputRef"
                type="text"
                inputmode="decimal"
                placeholder="0.00"
                class="w-full text-[22px] font-bold text-primary outline-none bg-transparent"
              />
            </div>
          </div>
          <span v-if="errors.amount" class="text-sm text-red-500 px-1">{{ errors.amount }}</span>
        </div>

        <p v-if="toAccount" class="text-xs text-surface-500 px-1">
          Funds will be moved to your Checking account.
        </p>

        <Button
          type="submit"
          label="Withdraw"
          outlined
          size="large"
          class="w-full rounded-full! mt-2"
          :loading="isSubmitting"
          :disabled="!amount"
        >
          <template #icon>
            <IconArrowUpLeft :size="16" />
          </template>
        </Button>
      </form>
    </template>
  </main>
</template>
