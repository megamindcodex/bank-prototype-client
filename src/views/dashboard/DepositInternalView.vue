<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useCurrencyInput } from 'vue-currency-input'
import Button from 'primevue/button'
import RadioButton from 'primevue/radiobutton'
import ProgressSpinner from 'primevue/progressspinner'
import { IconChevronLeft, IconPlus } from '@/components/icons'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { useFormValidation } from '@/composables/useFormValidation'
import { withdrawSchema } from '@/schemas/withdrawSchema'
import { successToast } from '@/utils/toastService.js'
import { toCents } from '@/utils/currency.js'

const accountTypeLabels = {
  CHECKING: 'Checking',
  SAVINGS: 'Savings',
  STOCKS: 'Stocks',
  LOAN: 'Loan',
}

const route = useRoute()
const router = useRouter()
const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { accounts } = storeToRefs(accountStore)
const { getAccountsRequest, checkSufficientBalance, withdrawRequest } = accountStore
const { errors, validate, setError } = useFormValidation(withdrawSchema)

const isLoading = ref(true)
const isSubmitting = ref(false)
const fromAccountNo = ref(null)

const { inputRef: amountInputRef, numberValue: amount } = useCurrencyInput({
  currency: 'USD',
  currencyDisplay: 'hidden',
  precision: 2,
  autoDecimalDigits: false,
  hideGroupingSeparatorOnFocus: false,
})

const toAccount = computed(() =>
  accounts.value.find((account) => account.accountNo === route.params.accountNumber)
)

// Loan is left out of the source list for now, and the destination account can't be its own source.
const fromAccountOptions = computed(() =>
  accounts.value
    .filter((account) => account.accountType !== 'LOAN' && account.accountNo !== toAccount.value?.accountNo)
    .map((account) => ({
      accountNo: account.accountNo,
      label: accountTypeLabels[account.accountType] ?? account.accountType,
    }))
)

const fromAccount = computed(() => accounts.value.find((account) => account.accountNo === fromAccountNo.value))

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

    const checkingAccount = accounts.value.find(
      (account) => account.accountType === 'CHECKING' && account.accountNo !== toAccount.value?.accountNo
    )
    fromAccountNo.value = checkingAccount?.accountNo ?? fromAccountOptions.value[0]?.accountNo ?? null
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
})

async function handleDeposit() {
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
    successToast('Deposit successful', `Moved from your ${accountTypeLabels[fromAccount.value.accountType] ?? fromAccount.value.accountType} account.`)
    router.push(`/dashboard/account/${toAccount.value.accountNo}`)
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
      <h1 class="text-base font-bold text-primary">Deposit</h1>
    </div>

    <div v-if="isLoading" class="flex justify-center py-12">
      <ProgressSpinner />
    </div>

    <template v-else-if="toAccount">
      <div class="flex flex-col items-center justify-center text-center px-4 pt-6 pb-8">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2">
          Available Balance
        </p>
        <p class="text-5xl font-bold text-primary">{{ formattedBalance }}</p>
      </div>

      <form class="flex flex-col gap-3.5 px-4" @submit.prevent="handleDeposit">
        <div
          class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4"
        >
          <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2.5">From</p>
          <div class="flex flex-col gap-3">
            <div
              v-for="option in fromAccountOptions"
              :key="option.accountNo"
              class="flex items-center gap-2.5"
            >
              <RadioButton
                v-model="fromAccountNo"
                :inputId="option.accountNo"
                :value="option.accountNo"
                name="fromAccount"
              />
              <label :for="option.accountNo" class="text-sm font-medium">{{ option.label }}</label>
            </div>
          </div>
        </div>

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

        <p v-if="fromAccount" class="text-xs text-surface-500 px-1">
          Funds will be moved from your {{ accountTypeLabels[fromAccount.accountType] ?? fromAccount.accountType }} account.
        </p>

        <Button
          type="submit"
          label="Deposit"
          outlined
          size="large"
          class="w-full rounded-full! mt-2"
          :loading="isSubmitting"
          :disabled="!amount || !fromAccountNo"
        >
          <template #icon>
            <IconPlus :size="16" />
          </template>
        </Button>
      </form>
    </template>
  </main>
</template>
