<script setup>
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { useFormValidation } from '@/composables/useFormValidation'
import { transferSchema } from '@/schemas/transferSchema'
import AccountCarousel from '@/components/AccountCarousel.vue'
import { IconDollar } from '@/components/icons'

const router = useRouter()
const accountStore = useAccountStore()
const { accounts } = storeToRefs(accountStore)
const { transferRequest } = accountStore

const { handleError } = useErrorHandler()
const { errors, validate, setError } = useFormValidation(transferSchema)

const currentPage = ref(0)

const currentAccount = computed(() => accounts.value[currentPage.value] ?? null)

const senderAccountNumber = computed(() => currentAccount.value?.accountNumber ?? null)

function onPageChange(page) {
  currentPage.value = page
}

const receiverAccountNumber = ref('')
const receiverName = ref('')
const amount = ref(null)
const narration = ref('')
const isLoading = ref(false)

const isFormFiledEmpty = computed(() => !receiverAccountNumber.value || !amount.value)

function applyValidationErrors(issues) {
  // Maps server-side validation issues directly to form field errors by path name.
  issues.forEach(({ path, message }) => setError(path[0], message))
}

async function handleTransfer() {
  if (
    !validate({
      receiverAccountNumber: receiverAccountNumber.value,
      amount: amount.value,
      narration: narration.value,
    })
  )
    return

  const payload = {
    senderAccountNumber: senderAccountNumber.value,
    receiverAccountNumber: receiverAccountNumber.value,
    amount: amount.value,
    narration: narration.value,
  }

  console.log('Transfer payload:', payload) // Debug log for payload
  try {
    isLoading.value = true
    const result = await transferRequest(payload)

    console.log('transactionId: ', result.transaction.id)
    router.push({ name: 'transaction-detail', params: { transactionId: result.transaction.id } })
  } catch (err) {
    const code = err?.code

    if (code === 'VALIDATION_ERROR' && err.issues?.length) applyValidationErrors(err.issues)
    else if (code === 'INVALID_AMOUNT' || code === 'INSUFFICIENT_BALANCE')
      setError('amount', err?.message)
    else if (code === 'SAME_ACCOUNT' || code === 'ACCOUNT_NOT_FOUND')
      setError('receiverAccountNumber', err?.message)
    else handleError(err)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <main>
    <AccountCarousel @update:page="onPageChange" />

    <form class="flex flex-col gap-6 p-4" @submit.prevent="handleTransfer">
      <div class="flex flex-col gap-1">
        <FloatLabel variant="in" size="large">
          <InputText
            id="receiverAccountNumber"
            v-model="receiverAccountNumber"
            class="w-full"
            size="large"
          />
          <label for="receiverAccountNumber">Beneficiary Account</label>
        </FloatLabel>
        <span v-if="receiverName" class="text-sm">{{ receiverName }}</span>
        <span v-if="errors.receiverAccountNumber" class="text-sm text-red-500">{{
          errors.receiverAccountNumber
        }}</span>
      </div>

      <div class="flex flex-col gap-1">
        <InputGroup>
          <InputGroupAddon>
            <IconDollar :size="20" />
          </InputGroupAddon>
          <FloatLabel variant="in" size="large">
            <InputNumber
              id="amount"
              v-model="amount"
              inputId="integeronly"
              class="w-full"
              size="large"
              :min="0"
              :useGrouping="false"
            />
            <label for="amount">Amount</label>
          </FloatLabel>
        </InputGroup>
      </div>
      <span v-if="errors.amount" class="text-sm text-red-500">{{ errors.amount }}</span>

      <FloatLabel variant="in" size="large">
        <InputText id="narration" v-model="narration" class="w-full" size="large" />
        <label for="narration">Narration (optional)</label>
      </FloatLabel>

      <Button type="submit" label="Transfer" :loading="isLoading" :disabled="isFormFiledEmpty" />
    </form>
  </main>
</template>
