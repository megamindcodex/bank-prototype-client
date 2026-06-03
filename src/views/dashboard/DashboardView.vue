<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import DashboardBreadcrumb from '@/components/DashboardBreadcrumb.vue'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const { getUserDataRequest } = userStore
const { userData, isUserDataLoading } = storeToRefs(userStore)

onMounted(async () => {
  try {
    isUserDataLoading.value = true
    await getUserDataRequest()
  } catch (err) {
    console.error(err)
  } finally {
    isUserDataLoading.value = false
  }
})
</script>

<template>
  <div class="flex flex-col gap-3 min-h-screen">
    <div
      v-if="isUserDataLoading"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
    >
      <ProgressSpinner />
    </div>
    <DashboardBreadcrumb />
    <div class="w-full flex justify-center">
      <RouterView v-if="!isUserDataLoading && userData" />
    </div>
  </div>
</template>
