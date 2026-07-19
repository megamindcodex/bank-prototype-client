<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterView, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useAdminStore } from '@/stores/adminStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { successToast } from '@/utils/toastService.js'

const router = useRouter()
const { handleError } = useErrorHandler()

const authStore = useAuthStore()
const { logoutRequest } = authStore

const adminStore = useAdminStore()
const { getAuditLogsRequest } = adminStore
const { isAuditLogsLoading } = storeToRefs(adminStore)

async function handleLogout() {
  try {
    await logoutRequest()
    successToast('Logged out', 'You have been logged out.')
    router.push('/auth/login')
  } catch (err) {
    handleError(err)
  }
}

async function loadAuditLogs() {
  try {
    isAuditLogsLoading.value = true
    await getAuditLogsRequest()
  } catch (err) {
    handleError(err)
  } finally {
    isAuditLogsLoading.value = false
  }
}

onMounted(() => {
  loadAuditLogs()
})
</script>

<template>
  <div class="flex flex-col min-h-screen bg-surface-50">
    <header
      class="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-[--p-surface-800] border-b border-surface-200"
    >
      <span class="text-base font-bold text-primary">Admin Panel</span>
      <button type="button" class="text-sm font-medium text-red-500" @click="handleLogout">
        Logout
      </button>
    </header>
    <div class="w-full flex justify-center flex-1">
      <RouterView />
    </div>
  </div>
</template>
