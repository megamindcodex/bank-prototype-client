<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { IconBell } from '@/components/icons'

const router = useRouter()
const userStore = useUserStore()
const { userData } = storeToRefs(userStore)

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
})
</script>

<template>
  <div class="flex items-center justify-between px-4 pt-2 pb-1">
    <div>
      <p class="text-sm text-surface-500 mb-0.5">{{ greeting }}</p>
      <p class="text-xl font-bold text-primary tracking-tight">{{ userData?.fullName }}</p>
    </div>
    <button
      type="button"
      class="w-10 h-10 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
      aria-label="Notifications"
      @click="router.push('/dashboard/notifications')"
    >
      <IconBell :size="20" />
    </button>
  </div>
</template>
