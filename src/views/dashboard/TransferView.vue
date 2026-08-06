<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useCurrencyInput } from 'vue-currency-input'
import { useAccountStore } from '@/stores/accountStore'
import { useUserStore } from '@/stores/userStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { useFormValidation } from '@/composables/useFormValidation'
import { transferSchema } from '@/schemas/transferSchema'
import { toCents } from '@/utils/currency.js'
import { successToast } from '@/utils/toastService.js'
import Message from 'primevue/message'
import TransferReviewSheet from '@/components/transfer/TransferReviewSheet.vue'
import { IconChevronLeft } from '@/components/icons'

const steps = [
  "Enter the beneficiary's account number.",
  'Type in the amount you want to send.',
  'Add an optional narration for your reference.',
  'Hit Transfer and confirm the transaction.',
]

const router = useRouter()
const accountStore = useAccountStore()
const { accounts } = storeToRefs(accountStore)
const { getAccountsRequest, checkSufficientBalance, transferRequest, getAccountNameRequest } =
  accountStore
const { userData } = storeToRefs(useUserStore())

const hasReachedWeeklyLimit = computed(() => userData.value?.weeklyRemainingLimit === 0)
const hasReachedDailyLimit = computed(() => userData.value?.dailyRemainingLimit === 0)
const hasReachedTransferLimit = computed(
  () => hasReachedWeeklyLimit.value || hasReachedDailyLimit.value
)

const limitGuardMessage = computed(() => {
  const user = userData.value
  if (!user) return ''

  if (hasReachedWeeklyLimit.value) {
    const resetAt = user.weeklyLimitResetAt
    return `You've reached your weekly transfer limit.${resetAt ? ` It resets ${new Date(resetAt).toLocaleString()}.` : ''}`
  }

  if (hasReachedDailyLimit.value) {
    const resetAt = user.dailyLimitResetAt
    return `You've reached your daily transfer limit.${resetAt ? ` It resets ${new Date(resetAt).toLocaleString()}.` : ''}`
  }

  return ''
})

const { handleError } = useErrorHandler()
const { errors, validate, setError } = useFormValidation(transferSchema)

// Transfers always send from Checking — there's no source picker.
const checkingAccount = computed(
  () => accounts.value.find((account) => account.accountType === 'CHECKING') ?? null
)
const senderAccountNumber = computed(() => checkingAccount.value?.accountNo ?? null)
const fromAccount = computed(() => ({ name: 'Checking' }))

onMounted(async () => {
  if (!accounts.value.length) {
    try {
      await getAccountsRequest()
    } catch (err) {
      handleError(err)
    }
  }
})

const receiverAccountNumber = ref('')
const narration = ref('')
const isLoading = ref(false)
const showReviewSheet = ref(false)

const { inputRef: amountInputRef, numberValue: amount } = useCurrencyInput({
  currency: 'USD',
  currencyDisplay: 'hidden',
  precision: 2,
  autoDecimalDigits: false,
  hideGroupingSeparatorOnFocus: false,
})

const isCheckingRecipient = ref(false)
const isRecipientVerified = ref(false)
const recipientMessage = ref('')
const recipientMessageSeverity = ref('')
let recipientCheckTimeout = null

const limitErrorMessage = ref('')

const isFormFiledEmpty = computed(() => !receiverAccountNumber.value || !amount.value)

async function handleVerifyRecipientAccount(accountNo) {
  isCheckingRecipient.value = true
  try {
    const { accountName } = await getAccountNameRequest(accountNo)
    recipientMessage.value = accountName
    recipientMessageSeverity.value = 'success'
    isRecipientVerified.value = true
  } catch (err) {
    recipientMessage.value = err?.message ?? 'Account not found.'
    recipientMessageSeverity.value = 'error'
    isRecipientVerified.value = false
  } finally {
    isCheckingRecipient.value = false
  }
}

watch(receiverAccountNumber, (value) => {
  isRecipientVerified.value = false
  recipientMessage.value = ''
  recipientMessageSeverity.value = ''

  clearTimeout(recipientCheckTimeout)

  if (!value) return

  recipientCheckTimeout = setTimeout(() => handleVerifyRecipientAccount(value), 600)
})

function applyValidationErrors(issues) {
  // Maps server-side validation issues directly to form field errors by path name.
  issues.forEach(({ path, message }) => setError(path[0], message))
}

function handleContinue() {
  if (hasReachedTransferLimit.value) return

  if (
    !validate({
      receiverAccountNumber: receiverAccountNumber.value,
      amount: amount.value,
      narration: narration.value,
    })
  )
    return

  const balanceMessage = checkSufficientBalance(senderAccountNumber.value, amount.value)
  if (balanceMessage) {
    showReviewSheet.value = false
    setError('amount', balanceMessage)
    return
  }
  showReviewSheet.value = true
}

async function handleTransfer() {
  const payload = {
    fromAccountNo: senderAccountNumber.value,
    toAccountNo: receiverAccountNumber.value,
    amount: toCents(amount.value),
  }

  limitErrorMessage.value = ''

  try {
    isLoading.value = true
    const result = await transferRequest(payload)

    successToast('Transfer successful', 'Your transfer has been sent.')
    router.push({ name: 'transaction-detail', params: { transactionId: result.ledgerEntryId } })
  } catch (err) {
    showReviewSheet.value = false

    const code = err?.code

    if (code === 'VALIDATION_ERROR' && err.issues?.length) applyValidationErrors(err.issues)
    else if (code === 'INSUFFICIENT_FUNDS') setError('amount', err?.message)
    else if (code === 'SELF_TRANSFER_NOT_ALLOWED' || code === 'ACCOUNT_NOT_FOUND')
      setError('receiverAccountNumber', err?.message)
    else if (code === 'DAILY_LIMIT_EXCEEDED' || code === 'WEEKLY_LIMIT_EXCEEDED')
      limitErrorMessage.value = err?.message
    else handleError(err)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="w-full max-w-xl mx-auto min-h-screen flex flex-col gap-2 pb-24 md:pb-8">
    <div class="flex items-center gap-3 px-1">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="router.back()"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">Transfer</h1>
    </div>

    <main class="w-full flex flex-col gap-4 p-4 bg-white dark:bg-[--p-surface-800] rounded-xl">
      <!-- Step-by-step banner -->
      <div
        class="flex flex-col gap-3 bg-gray-50 dark:bg-[--p-surface-700] border border-gray-200 dark:border-mist-600 p-4"
      >
        <h2 class="text-base font-semibold">How to Make a Transfer</h2>
        <ol class="flex flex-col gap-2 list-none">
          <li v-for="(step, i) in steps" :key="i" class="flex items-start gap-3">
            <span
              class="min-w-6 h-6 rounded-full bg-(--p-primary-color) text-white text-xs flex items-center justify-center font-semibold"
            >
              {{ i + 1 }}
            </span>
            <span class="text-mist-500 leading-6 font-bold">{{ step }}</span>
          </li>
        </ol>
      </div>

      <!-- Tip -->
      <Message severity="info" :closable="false" class="!rounded-none">
        <span class="text-sm"
          >Transfers to accounts within this bank are instant and free of charge.</span
        >
      </Message>

      <!-- Warning -->
      <Message severity="warn" :closable="false" class="!rounded-none">
        <span class="text-sm"
          >Double-check the beneficiary account number — transfers cannot be reversed once
          confirmed.</span
        >
      </Message>

      <form class="flex flex-col gap-3.5" @submit.prevent="handleContinue">
        <div
          class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4"
        >
          <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2.5">From</p>
          <p class="text-[15px] font-semibold text-primary">Checking Account</p>
          <p v-if="checkingAccount" class="text-sm text-surface-500 mt-0.5">
            {{ checkingAccount.accountNo }}
          </p>
        </div>

        <div class="flex flex-col gap-1">
          <div
            class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4"
          >
            <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2.5">To</p>
            <input
              v-model="receiverAccountNumber"
              type="text"
              inputmode="numeric"
              placeholder="Enter recipient account number"
              class="w-full text-[20px] font-bold outline-none bg-transparent"
            />
          </div>
          <span v-if="errors.receiverAccountNumber" class="text-sm text-red-500 px-1">
            {{ errors.receiverAccountNumber }}
          </span>
          <Message
            v-if="recipientMessageSeverity"
            :severity="recipientMessageSeverity"
            :closable="false"
            class="!rounded-none"
          >
            <span class="text-sm">{{ recipientMessage }}</span>
          </Message>
        </div>

        <div
          class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4"
        >
          <div class="flex items-center justify-between mb-2.5">
            <p class="text-xs font-semibold uppercase tracking-wide text-surface-500">Message</p>
            <span class="text-xs text-surface-500">{{ narration.length }}/200</span>
          </div>
          <textarea
            v-model="narration"
            rows="1"
            maxlength="200"
            placeholder="E.g., for lunch"
            class="w-full text-[20px] font-bold outline-none bg-transparent resize-none"
          ></textarea>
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
          <Message
            v-if="limitGuardMessage || limitErrorMessage"
            severity="warn"
            :closable="false"
            class="!rounded-none [--p-message-warn-background:#fff7ed] [--p-message-warn-border-color:#fed7aa] [--p-message-warn-color:#c2410c] dark:[--p-message-warn-background:rgba(249,115,22,0.16)] dark:[--p-message-warn-border-color:rgba(194,65,12,0.4)] dark:[--p-message-warn-color:#fb923c]"
          >
            <span class="text-sm">{{ limitGuardMessage || limitErrorMessage }}</span>
          </Message>
        </div>

        <Button
          type="submit"
          label="Continue"
          size="large"
          class="rounded-full! mt-2"
          :disabled="isFormFiledEmpty || !isRecipientVerified || hasReachedTransferLimit"
        />
      </form>

      <TransferReviewSheet
        v-model:visible="showReviewSheet"
        :from-account="fromAccount"
        :receiver-account-number="receiverAccountNumber"
        :receiver-account-name="recipientMessage"
        :amount="amount"
        :narration="narration"
        :loading="isLoading"
        @confirm="handleTransfer"
      />
    </main>
  </div>
</template>
