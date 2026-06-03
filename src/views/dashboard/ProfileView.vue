<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { useAuthStore } from '@/stores/authStore.js'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { successToast } from '@/utils/toastService.js'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Tag from 'primevue/tag'

const router = useRouter()
const { handleError } = useErrorHandler()

const userStore = useUserStore()
const { userData } = storeToRefs(userStore)

const authStore = useAuthStore()
const { logoutRequest } = authStore

const accountStore = useAccountStore()

const initials = computed(() => {
  const first = userData.value?.profile?.firstName?.[0] ?? ''
  const last = userData.value?.profile?.lastName?.[0] ?? ''
  return (first + last).toUpperCase()
})

const fullName = computed(() => {
  const first = userData.value?.profile?.firstName ?? ''
  const last = userData.value?.profile?.lastName ?? ''
  return `${first} ${last}`.trim()
})

const verificationSeverity = computed(() => {
  const status = userData.value?.verificationStatus
  if (status === 'VERIFIED') return 'success'
  if (status === 'PENDING') return 'info'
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

function memberSince(dateString) {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
}

const isLoggingOut = ref(false)

async function handleLogout() {
  try {
    isLoggingOut.value = true
    await logoutRequest()
    userData.value = null
    // accountStore.$reset()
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
  <main v-if="userData" class="w-full flex justify-center">
    <div class="w-full flex flex-col gap-6 p-6 pb-10 max-w-lg">
      <!-- Avatar + Name -->
      <div class="w-full flex flex-col items-center gap-3 pt-4">
        <Avatar :label="initials" shape="circle" size="xlarge" />
        <div class="flex flex-col items-center gap-1">
          <h2 class="text-xl font-semibold capitalize">{{ fullName }}</h2>
          <span class="text-sm text-mist-400">{{ userData.email }}</span>
          <Tag
            :value="userData.verificationStatus"
            :severity="verificationSeverity"
            :pt="{ root: { class: '!bg-transparent border border-current mt-1 text-xs' } }"
          />
        </div>
      </div>

      <!-- Personal Information -->
      <section class="w-full flex flex-col gap-3">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">
          Personal Information
        </h3>
        <div
          class="flex flex-col gap-0 bg-mist-800 border border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3 border-b border-mist-600">
            <span class="text-sm text-mist-400">Phone</span>
            <span class="text-sm font-medium">{{ userData.phone ?? '—' }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">Date of Birth</span>
            <span class="text-sm font-medium">{{ formatDate(userData.profile?.dateOfBirth) }}</span>
          </div>
        </div>
      </section>

      <!-- Address -->
      <section class="w-full flex flex-col gap-3 rounded-sm">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">Address</h3>
        <div
          class="flex flex-col gap-0 bg-mist-800 border border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3 border-b border-mist-600">
            <span class="text-sm text-mist-400">Street</span>
            <span class="text-sm font-medium capitalize">{{
              userData.profile?.address ?? '—'
            }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3 border-b border-mist-600">
            <span class="text-sm text-mist-400">City</span>
            <span class="text-sm font-medium capitalize">{{ userData.profile?.city ?? '—' }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3 border-b border-mist-600">
            <span class="text-sm text-mist-400">State</span>
            <span class="text-sm font-medium capitalize">{{ userData.profile?.state ?? '—' }}</span>
          </div>
          <div class="flex justify-between items-center px-4 py-3">
            <span class="text-sm text-mist-400">ZIP</span>
            <span class="text-sm font-medium">{{ userData.profile?.zip ?? '—' }}</span>
          </div>
        </div>
      </section>

      <!-- Account -->
      <section class="flex flex-col gap-3">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-mist-400">Account</h3>
        <div
          class="flex flex-col gap-0 bg-mist-800 border border-mist-600 rounded-sm overflow-hidden"
        >
          <div class="flex justify-between items-center px-4 py-3 border-b border-mist-600">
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
