<script setup>
import { reactive, ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { useFormValidation } from '@/composables/useFormValidation'
import { kycSchema } from '@/schemas/kycSchema'
import { successToast } from '@/utils/toastService.js'
import { AVERAGE_INCOME_OPTIONS, OCCUPATION_OPTIONS } from '@/data/kycOptions.js'

import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import DatePicker from 'primevue/datepicker'
import Textarea from 'primevue/textarea'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import { IconChevronLeft } from '@/components/icons'

const router = useRouter()
const { handleError } = useErrorHandler()

const userStore = useUserStore()
const { userData } = storeToRefs(userStore)
const { getUserDataRequest, completeKycRegistrationRequest } = userStore

const { errors, isValid, validate, validateField } = useFormValidation(kycSchema)

const idTypeOptions = [
  { label: 'National ID', value: 'NATIONAL_ID' },
  { label: 'Passport', value: 'PASSPORT' },
  { label: "Driver's License", value: 'DRIVERS_LICENSE' },
  { label: "Voter's Card", value: 'VOTERS_CARD' },
]

const form = reactive({
  ssn: '',
  idType: '',
  idNumber: '',
  dateOfBirth: { month: null, date: null, year: null },
  address: '',
  averageIncome: '',
  occupation: '',
})

const dobModel = computed({
  get() {
    const { month, date, year } = form.dateOfBirth
    if (month == null || date == null || year == null) return null
    return new Date(year, month - 1, date)
  },
  set(value) {
    form.dateOfBirth = value
      ? { month: value.getMonth() + 1, date: value.getDate(), year: value.getFullYear() }
      : { month: null, date: null, year: null }
  },
})

const loading = ref(false)

const kycStatus = computed(() => userData.value?.kycStatus)
const isReadOnly = computed(() => kycStatus.value === 'PENDING' || kycStatus.value === 'VERIFIED')

const statusSeverity = computed(() => {
  if (kycStatus.value === 'VERIFIED') return 'success'
  if (kycStatus.value === 'PENDING') return 'info'
  if (kycStatus.value === 'REJECTED') return 'danger'
  return 'warn'
})

function blurField(field) {
  validateField(field, form)
}

async function handleSubmit() {
  if (!validate(form)) return

  try {
    loading.value = true
    await completeKycRegistrationRequest(form)
    await getUserDataRequest()
    successToast('Verification submitted', 'Your information has been sent for review.')
    router.push('/dashboard/profile')
  } catch (err) {
    handleError(err)
  } finally {
    loading.value = false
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
      <h1 class="text-base font-bold text-primary">Verify Account</h1>
    </div>

    <div class="px-4 pt-2">
      <Card class="w-full shadow-sm">
        <template #header>
          <div class="px-6 pt-6 text-center">
            <h1 class="text-2xl font-bold text-surface-900">Complete Verification</h1>
            <p class="text-surface-500 mt-1 text-sm">
              We need a few more details to verify your identity.
            </p>
          </div>
        </template>

        <template #content>
          <div v-if="kycStatus === 'REJECTED' && userData?.kycRejectionReason" class="mb-4">
            <div class="rounded-md border border-red-200 bg-red-50 dark:bg-red-500/10 px-4 py-3">
              <p class="text-sm font-medium text-red-600">Your previous submission was rejected</p>
              <p class="text-sm text-red-500 mt-0.5">{{ userData.kycRejectionReason }}</p>
            </div>
          </div>

          <div v-if="isReadOnly" class="flex flex-col items-center gap-3 py-6 text-center">
            <Tag
              :value="kycStatus"
              :severity="statusSeverity"
              :pt="{ root: { class: '!bg-transparent border border-current text-sm px-3 py-1' } }"
            />
            <p class="text-sm text-surface-500">
              {{
                kycStatus === 'VERIFIED'
                  ? 'Your account is already verified.'
                  : 'Your submission is awaiting review. You can resubmit once it has been reviewed.'
              }}
            </p>
          </div>

          <form v-else class="flex flex-col gap-4" @submit.prevent="handleSubmit">
            <div class="flex flex-col gap-1">
              <label for="ssn" class="text-sm font-medium text-surface-700">SSN</label>
              <InputText
                id="ssn"
                v-model="form.ssn"
                placeholder="123456789"
                inputmode="numeric"
                maxlength="9"
                class="w-full"
                @blur="blurField('ssn')"
              />
              <span v-if="errors.ssn" class="text-sm text-red-500">{{ errors.ssn }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <label for="idType" class="text-sm font-medium text-surface-700">ID Type</label>
              <Select
                id="idType"
                v-model="form.idType"
                :options="idTypeOptions"
                option-label="label"
                option-value="value"
                placeholder="Select an ID type"
                class="w-full"
                @blur="blurField('idType')"
              />
              <span v-if="errors.idType" class="text-sm text-red-500">{{ errors.idType }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <label for="idNumber" class="text-sm font-medium text-surface-700">ID Number</label>
              <InputText
                id="idNumber"
                v-model="form.idNumber"
                placeholder="e.g. A1234567"
                class="w-full"
                @blur="blurField('idNumber')"
              />
              <span v-if="errors.idNumber" class="text-sm text-red-500">{{ errors.idNumber }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <label for="dateOfBirth" class="text-sm font-medium text-surface-700">
                Date of Birth
              </label>
              <DatePicker
                id="dateOfBirth"
                v-model="dobModel"
                date-format="M dd, yy"
                show-icon
                icon-display="input"
                :max-date="new Date()"
                placeholder="Select your date of birth"
                class="w-full"
                input-class="w-full"
                @date-select="blurField('dateOfBirth')"
                @blur="blurField('dateOfBirth')"
              />
              <span v-if="errors.dateOfBirth" class="text-sm text-red-500">{{
                errors.dateOfBirth
              }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <label for="address" class="text-sm font-medium text-surface-700">Address</label>
              <Textarea
                id="address"
                v-model="form.address"
                placeholder="Street, city, state"
                rows="2"
                auto-resize
                class="w-full"
                @blur="blurField('address')"
              />
              <span v-if="errors.address" class="text-sm text-red-500">{{ errors.address }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <label for="averageIncome" class="text-sm font-medium text-surface-700">
                Average Income
              </label>
              <Select
                id="averageIncome"
                v-model="form.averageIncome"
                :options="AVERAGE_INCOME_OPTIONS"
                option-label="label"
                option-value="value"
                placeholder="Select an income range"
                class="w-full"
                @blur="blurField('averageIncome')"
              />
              <span v-if="errors.averageIncome" class="text-sm text-red-500">{{
                errors.averageIncome
              }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <label for="occupation" class="text-sm font-medium text-surface-700">Occupation</label>
              <Select
                id="occupation"
                v-model="form.occupation"
                :options="OCCUPATION_OPTIONS"
                filter
                placeholder="Select an occupation"
                class="w-full"
                @blur="blurField('occupation')"
              />
              <span v-if="errors.occupation" class="text-sm text-red-500">{{
                errors.occupation
              }}</span>
            </div>

            <Button
              type="submit"
              label="Submit for verification"
              class="w-full mt-2"
              :loading="loading"
              :disabled="!isValid"
            />
          </form>
        </template>
      </Card>
    </div>
  </main>
</template>
