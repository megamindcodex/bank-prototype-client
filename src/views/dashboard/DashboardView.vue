<script setup>
import { useUserStore } from '@/stores/userStore'
import { useAccountStore } from '@/stores/accountStore'
import { storeToRefs } from 'pinia'
import { computed, ref, provide, onMounted } from 'vue'
import DashboardBreadcrumb from '@/components/DashboardBreadcrumb.vue'

const userStore = useUserStore()
const { userData } = storeToRefs(userStore)
const { getUserDataRequest } = userStore

const dashboardDataLoading = ref(false)
provide('dashboardDataLoading', dashboardDataLoading)

onMounted(async () => {
  if (!userData.value) {
    await getUserDataRequest()
  }
})

const accountStore = useAccountStore()
const { accounts } = storeToRefs(accountStore)

const dashBordLoaded = computed(() => !!userData.value)
</script>

<template>
  <div class="flex flex-col gap-3 min-h-screen">
    <Dialog
      :visible="dashboardDataLoading"
      :closable="false"
      :modal="true"
      position="center"
      class="w-full"
    >
      <ProgressBar mode="indeterminate" />
    </Dialog>
    <DashboardBreadcrumb />
    <RouterView v-if="dashBordLoaded" />
  </div>
</template>
