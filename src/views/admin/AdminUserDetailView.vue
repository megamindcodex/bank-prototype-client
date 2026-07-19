<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/adminStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { useFormValidation } from '@/composables/useFormValidation'
import { verifyKycSchema } from '@/schemas/verifyKycSchema'
import { successToast } from '@/utils/toastService.js'
import Tag from 'primevue/tag'
import Select from 'primevue/select'
import Textarea from 'primevue/textarea'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import { IconChevronLeft } from '@/components/icons'

const route = useRoute()
const router = useRouter()
const { handleError } = useErrorHandler()

const adminStore = useAdminStore()
const { getUserByIdRequest, verifyKycRequest } = adminStore
const { selectedUser } = storeToRefs(adminStore)

const isLoading = ref(true)
const isVerifying = ref(false)
const isVerifyDialogOpen = ref(false)

const decisionOptions = [
  { label: 'VERIFIED', value: 'VERIFIED' },
  { label: 'REJECT', value: 'REJECTED' },
]

const verifyForm = reactive({
  decision: '',
  rejectionReason: '',
})

const {
  errors: verifyErrors,
  isValid: isVerifyValid,
  validate: validateVerify,
  validateField: validateVerifyField,
  clearErrors: clearVerifyErrors,
} = useFormValidation(verifyKycSchema)

function blurVerifyField(field) {
  validateVerifyField(field, verifyForm)
}

function openVerifyDialog() {
  verifyForm.decision = ''
  verifyForm.rejectionReason = ''
  clearVerifyErrors()
  isVerifyDialogOpen.value = true
}

async function handleVerify() {
  if (!validateVerify(verifyForm)) return

  const payload =
    verifyForm.decision === 'REJECTED'
      ? { decision: verifyForm.decision, rejectionReason: verifyForm.rejectionReason }
      : { decision: verifyForm.decision }

  try {
    isVerifying.value = true
    await verifyKycRequest(route.params.userId, payload)
    await getUserByIdRequest(route.params.userId)
    successToast('Decision submitted', `KYC has been ${verifyForm.decision.toLowerCase()}.`)
    isVerifyDialogOpen.value = false
  } catch (err) {
    handleError(err)
  } finally {
    isVerifying.value = false
  }
}

const kycSeverity = computed(() => {
  const status = selectedUser.value?.kycStatus
  if (status === 'VERIFIED') return 'success'
  if (status === 'PENDING') return 'info'
  if (status === 'REJECTED') return 'danger'
  return 'warn'
})

function formatDate(dateString) {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function formatDateOfBirth(dob) {
  if (!dob?.month || !dob?.date || !dob?.year) return '—'
  return new Date(dob.year, dob.month - 1, dob.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

onMounted(async () => {
  try {
    isLoading.value = true
    await getUserByIdRequest(route.params.userId)
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <main class="w-full max-w-xl mx-auto pb-10">
    <div class="flex items-center gap-3 px-4 pt-4 pb-2">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="router.back()"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">User Details</h1>
    </div>

    <div v-if="!isLoading && selectedUser" class="flex flex-col gap-6 p-4">
      <section class="flex flex-col gap-3">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">Profile</h3>
        <div
          class="flex flex-col divide-y divide-gray-200 dark:divide-mist-600 bg-white dark:bg-[--p-surface-800] border border-gray-200 dark:border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Name</span>
            <span class="text-sm font-medium capitalize">{{ selectedUser.fullName }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Email</span>
            <span class="text-sm font-medium">{{ selectedUser.email }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Phone</span>
            <span class="text-sm font-medium">{{ selectedUser.phone ?? '—' }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Role</span>
            <span class="text-sm font-medium capitalize">{{
              selectedUser.role?.toLowerCase()
            }}</span>
          </div>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <div
          class="flex items-center justify-between px-4 py-3 bg-white dark:bg-[--p-surface-800] border border-gray-200 dark:border-mist-600 rounded-sm"
        >
          <div class="flex items-center gap-2">
            <span class="text-sm text-mist-400">Verified</span>
            <Tag
              :value="selectedUser.verified ? 'Verified' : 'Unverified'"
              :severity="selectedUser.verified ? 'success' : 'warn'"
              :pt="{ root: { class: '!bg-transparent border border-current text-xs' } }"
            />
          </div>
          <Button
            v-if="selectedUser.kycStatus === 'PENDING'"
            label="Verify"
            size="small"
            @click="openVerifyDialog"
          />
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">
          Account Status
        </h3>
        <div
          class="flex flex-col divide-y divide-gray-200 dark:divide-mist-600 bg-white dark:bg-[--p-surface-800] border border-gray-200 dark:border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Joined</span>
            <span class="text-sm font-medium">{{ formatDate(selectedUser.createdAt) }}</span>
          </div>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">KYC</h3>
        <div
          class="flex flex-col divide-y divide-gray-200 dark:divide-mist-600 bg-white dark:bg-[--p-surface-800] border border-gray-200 dark:border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Status</span>
            <Tag
              :value="selectedUser.kycStatus ?? 'UNVERIFIED'"
              :severity="kycSeverity"
              :pt="{ root: { class: '!bg-transparent border border-current text-xs' } }"
            />
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">ID Type</span>
            <span class="text-sm font-medium capitalize">{{
              selectedUser.idType?.replaceAll('_', ' ').toLowerCase() ?? '—'
            }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Address</span>
            <span class="text-sm font-medium capitalize">{{ selectedUser.address ?? '—' }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Date of Birth</span>
            <span class="text-sm font-medium">{{
              formatDateOfBirth(selectedUser.dateOfBirth)
            }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Average Income</span>
            <span class="text-sm font-medium">{{ selectedUser.averageIncome ?? '—' }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Occupation</span>
            <span class="text-sm font-medium capitalize">{{ selectedUser.occupation ?? '—' }}</span>
          </div>
          <div
            v-if="selectedUser.kycStatus === 'REJECTED'"
            class="flex justify-between items-center px-4 py-3 gap-4"
          >
            <span class="text-sm text-mist-400 shrink-0">Rejection Reason</span>
            <span class="text-sm font-medium text-right">{{
              selectedUser.kycRejectionReason ?? '—'
            }}</span>
          </div>
          <div
            v-if="selectedUser.kycSubmittedAt"
            class="flex justify-between items-center px-4 py-3"
          >
            <span class="text-sm text-mist-400">Submitted</span>
            <span class="text-sm font-medium">{{ formatDate(selectedUser.kycSubmittedAt) }}</span>
          </div>
          <div
            v-if="selectedUser.kycReviewedAt"
            class="flex justify-between items-center px-4 py-3"
          >
            <span class="text-sm text-mist-400">Reviewed</span>
            <span class="text-sm font-medium">{{ formatDate(selectedUser.kycReviewedAt) }}</span>
          </div>
        </div>
      </section>
    </div>

    <!-- Verify user from Dialog -->
    <Dialog
      v-model:visible="isVerifyDialogOpen"
      modal
      header="Update User KYC"
      class="w-full max-w-sm mx-4"
    >
      <form class="flex flex-col gap-4" @submit.prevent="handleVerify">
        <div class="flex flex-col gap-1">
          <label for="decision" class="text-sm font-medium text-surface-700">Decision</label>
          <Select
            id="decision"
            v-model="verifyForm.decision"
            :options="decisionOptions"
            option-label="label"
            option-value="value"
            placeholder="Select a decision"
            class="w-full"
            @blur="blurVerifyField('decision')"
          />
          <span v-if="verifyErrors.decision" class="text-sm text-red-500">{{
            verifyErrors.decision
          }}</span>
        </div>

        <div v-if="verifyForm.decision === 'REJECTED'" class="flex flex-col gap-1">
          <label for="rejectionReason" class="text-sm font-medium text-surface-700">
            Rejection Reason
          </label>
          <Textarea
            id="rejectionReason"
            v-model="verifyForm.rejectionReason"
            placeholder="Explain why this submission is being rejected"
            rows="3"
            auto-resize
            class="w-full"
            @blur="blurVerifyField('rejectionReason')"
          />
          <span v-if="verifyErrors.rejectionReason" class="text-sm text-red-500">{{
            verifyErrors.rejectionReason
          }}</span>
        </div>

        <Button
          type="submit"
          label="Confirm"
          class="w-full"
          :loading="isVerifying"
          :disabled="!isVerifyValid"
        />
      </form>
    </Dialog>
  </main>
</template>
