<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { useAccountStore } from '@/stores/accountStore'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { IconBell, IconRefresh } from '@/components/icons'

const router = useRouter()
const userStore = useUserStore()
const { userData } = storeToRefs(userStore)

const { reloadDashboardRequest } = useAccountStore()
const { handleError } = useErrorHandler()

const isReloading = ref(false)

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
})

async function handleReload() {
  isReloading.value = true
  try {
    await reloadDashboardRequest()
  } catch (err) {
    handleError(err)
  } finally {
    isReloading.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-between px-4 pt-2 pb-1">
    <div>
      <p class="text-sm text-surface-500 mb-0.5">{{ greeting }}</p>
      <p class="text-xl font-bold text-primary tracking-tight">{{ userData?.fullName }}</p>
    </div>
    <div class="flex items-center gap-3 shrink-0">
      <button
        type="button"
        class="w-10 h-10 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0 disabled:opacity-50"
        aria-label="Reload dashboard"
        :disabled="isReloading"
        @click="handleReload"
      >
        <IconRefresh :size="18" :class="{ 'animate-spin': isReloading }" />
      </button>
      <button
        type="button"
        class="w-10 h-10 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Notifications"
        @click="router.push('/dashboard/notifications')"
      >
        <IconBell :size="20" />
      </button>
    </div>
  </div>
</template>
