<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { useAuthStore } from '@/stores/authStore.js'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { successToast } from '@/utils/toastService.js'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import { IconChevronLeft, IconChevronRight } from '@/components/icons'

const router = useRouter()
const { handleError } = useErrorHandler()

const userStore = useUserStore()
const { userData } = storeToRefs(userStore)

const authStore = useAuthStore()
const { logoutRequest } = authStore

const initials = computed(() => {
  const [first, last] = userData.value?.fullName?.split(' ') ?? []
  return ((first?.[0] ?? '') + (last?.[0] ?? '')).toUpperCase()
})

const verificationSeverity = computed(() => {
  const status = userData.value?.kycStatus
  if (status === 'VERIFIED') return 'success'
  if (status === 'PENDING') return 'info'
  if (status === 'REJECTED') return 'danger'
  return 'warn'
})

const isVerified = computed(() => !!userData.value?.verified)

function formatDate(dateString) {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function memberSince(dateString) {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
}

const isLoggingOut = ref(false)

async function handleLogout() {
  try {
    isLoggingOut.value = true
    await logoutRequest()
    successToast('success', 'Logged out')
    router.push('/auth/login')
  } catch (err) {
    handleError(err)
  } finally {
    isLoggingOut.value = false
  }
}
</script>

<template>
  <main v-if="userData" class="w-full min-h-[120vh] flex flex-col items-center">
    <div class="w-full flex items-center gap-3 px-4 pt-4 pb-2 max-w-lg">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="router.back()"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">Profile</h1>
    </div>
    <div class="w-full flex flex-col gap-6 p-6 pb-24 md:pb-8 max-w-lg">
      <!-- Avatar + Name -->
      <div class="w-full flex flex-col items-center gap-3 pt-4">
        <Avatar :label="initials" shape="circle" size="xlarge" />
        <div class="flex flex-col items-center gap-1">
          <h2 class="text-xl font-semibold capitalize">{{ userData.fullName }}</h2>
          <span class="text-sm text-mist-400">{{ userData.email }}</span>
        </div>
      </div>

      <!-- Personal Information -->
      <section class="w-full flex flex-col gap-3">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">
          Personal Information
        </h3>
        <div
          class="flex flex-col divide-y divide-gray-200 dark:divide-mist-600 bg-white dark:bg-[--p-surface-800] border border-gray-200 dark:border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Phone</span>
            <span class="text-sm font-medium">{{ userData.phone ?? '—' }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Occupation</span>
            <span class="text-sm font-medium capitalize">{{ userData.occupation ?? '—' }}</span>
          </div>
        </div>
      </section>

      <!-- Verification Status -->
      <section class="w-full flex flex-col gap-3 rounded-sm">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">
          Verification Status
        </h3>
        <div
          class="flex flex-col divide-y divide-gray-200 dark:divide-mist-600 bg-white dark:bg-[--p-surface-800] border border-gray-200 dark:border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Status</span>
            <Tag
              :value="userData.kycStatus ?? 'UNVERIFIED'"
              :severity="verificationSeverity"
              :pt="{ root: { class: '!bg-transparent border border-current text-xs' } }"
            />
            <RouterLink
              v-if="!isVerified"
              to="/dashboard/verify"
              class="flex items-center gap-1 text-sm text-(--p-primary-color)"
            >
              Verify Account
              <IconChevronRight :size="16" />
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- Verification -->
      <section class="w-full flex flex-col gap-3 rounded-sm">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">Verification</h3>
        <div
          class="flex flex-col divide-y divide-gray-200 dark:divide-mist-600 bg-white dark:bg-[--p-surface-800] border border-gray-200 dark:border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Address</span>
            <span class="text-sm font-medium capitalize">{{ userData.address ?? '—' }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">ID Type</span>
            <span class="text-sm font-medium capitalize">{{
              userData.idType?.replaceAll('_', ' ').toLowerCase() ?? '—'
            }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Average Income</span>
            <span class="text-sm font-medium">{{
              userData.averageIncome != null ? userData.averageIncome.toLocaleString('en-US') : '—'
            }}</span>
          </div>
          <div
            v-if="userData.kycStatus === 'REJECTED'"
            class="flex justify-between items-center px-4 py-3 gap-4"
          >
            <span class="text-sm text-mist-400 shrink-0">Rejection Reason</span>
            <span class="text-sm font-medium text-right">{{
              userData.kycRejectionReason ?? '—'
            }}</span>
          </div>
          <div v-if="userData.kycSubmittedAt" class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Submitted</span>
            <span class="text-sm font-medium">{{ formatDate(userData.kycSubmittedAt) }}</span>
          </div>
        </div>
      </section>

      <!-- Account -->
      <section class="flex flex-col gap-3">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">Account</h3>
        <div
          class="flex flex-col gap-0 bg-white dark:bg-[--p-surface-800] border border-gray-200 dark:border-mist-600 rounded-sm overflow-hidden"
        >
          <div
            class="flex justify-between items-center px-4 py-3 border-b border-gray-200 dark:border-mist-600"
          >
            <span class="text-sm text-mist-400">Member since</span>
            <span class="text-sm font-medium">{{ memberSince(userData.createdAt) }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Role</span>
            <span class="text-sm font-medium capitalize">{{
              userData.role?.toLowerCase() ?? '—'
            }}</span>
          </div>
        </div>
      </section>

      <!-- Logout -->
      <Button
        :label="isLoggingOut ? 'Logging out...' : 'Logout'"
        severity="danger"
        outlined
        :loading="isLoggingOut"
        :disabled="isLoggingOut"
        class="w-full mt-2"
        @click="handleLogout"
      />
    </div>
  </main>
</template>
