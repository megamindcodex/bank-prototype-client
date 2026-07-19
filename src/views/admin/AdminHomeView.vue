<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import { useAdminStore } from '@/stores/adminStore'
import { useErrorHandler } from '@/composables/useErrorHandler'

import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import Dialog from 'primevue/dialog'
import { IconRefresh } from '@/components/icons'

const { userData } = storeToRefs(useUserStore())
const { handleError } = useErrorHandler()

const adminStore = useAdminStore()
const { getUsersRequest, getAuditLogsRequest } = adminStore
const { users, paymentLogs, activityLogs, isAuditLogsLoading } = storeToRefs(adminStore)

const activeTab = ref('overview')
const isUsersLoading = ref(false)

const selectedLog = ref(null)
const isLogDialogOpen = ref(false)

function openLogDialog(log) {
  selectedLog.value = log
  isLogDialogOpen.value = true
}

const totalUsers = computed(() => users.value.length)
const verifiedUsers = computed(() => users.value.filter((u) => u.verified).length)
const activeUsers = computed(() => users.value.filter((u) => u.isActive).length)
const adminCount = computed(() => users.value.filter((u) => u.role === 'ADMIN').length)

function formatDate(dateString) {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

async function handleReload() {
  try {
    isUsersLoading.value = true
    isAuditLogsLoading.value = true
    await Promise.all([getUsersRequest(), getAuditLogsRequest()])
  } catch (err) {
    handleError(err)
  } finally {
    isUsersLoading.value = false
    isAuditLogsLoading.value = false
  }
}

onMounted(() => {
  handleReload()
})
</script>

<template>
  <main class="w-full max-w-5xl mx-auto p-4 pb-10">
    <div class="flex items-center justify-between">
      <h1 class="text-xl font-bold text-primary">Welcome, {{ userData?.fullName ?? 'Admin' }}</h1>
      <div class="flex items-center gap-2">
        <span>Reload data</span>
        <button
          type="button"
          class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0 disabled:opacity-50"
          aria-label="Refresh data"
          :disabled="isUsersLoading || isAuditLogsLoading"
          @click="handleReload"
        >
          <IconRefresh :size="18" :class="{ 'animate-spin': isUsersLoading || isAuditLogsLoading }" />
        </button>
      </div>
    </div>
    <p class="text-sm text-surface-500 mt-1 mb-4">Manage users and review platform activity.</p>

    <Tabs v-model:value="activeTab">
      <TabList>
        <Tab value="overview">Overview</Tab>
        <Tab value="users">Users</Tab>
        <Tab value="activity-logs">Activity Logs</Tab>
        <Tab value="payment-log">Payment Log</Tab>
      </TabList>

      <TabPanels>
        <TabPanel value="overview">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
            <div
              class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-xl p-4"
            >
              <p class="text-xs text-surface-500">Total Users</p>
              <p class="text-2xl font-bold text-primary">{{ totalUsers }}</p>
            </div>
            <div
              class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-xl p-4"
            >
              <p class="text-xs text-surface-500">Verified</p>
              <p class="text-2xl font-bold text-primary">{{ verifiedUsers }}</p>
            </div>
            <div
              class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-xl p-4"
            >
              <p class="text-xs text-surface-500">Active</p>
              <p class="text-2xl font-bold text-primary">{{ activeUsers }}</p>
            </div>
            <div
              class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-xl p-4"
            >
              <p class="text-xs text-surface-500">Admins</p>
              <p class="text-2xl font-bold text-primary">{{ adminCount }}</p>
            </div>
          </div>
        </TabPanel>

        <TabPanel value="users">
          <DataTable
            :value="users"
            :loading="isUsersLoading"
            paginator
            :rows="10"
            data-key="id"
            class="pt-4"
          >
            <Column field="fullName" header="Name" />
            <Column field="email" header="Email" />
            <Column field="phone" header="Phone" />
            <Column field="role" header="Role" />
            <Column header="Verified">
              <template #body="{ data }">
                <Tag
                  :value="data.verified ? 'Verified' : 'Unverified'"
                  :severity="data.verified ? 'success' : 'warn'"
                  :pt="{ root: { class: '!bg-transparent border border-current text-xs' } }"
                />
              </template>
            </Column>
            <Column header="Joined">
              <template #body="{ data }">{{ formatDate(data.createdAt) }}</template>
            </Column>
            <Column header="">
              <template #body="{ data }">
                <RouterLink
                  :to="{ name: 'admin-user-detail', params: { userId: data.id } }"
                  class="text-sm font-medium text-primary hover:underline"
                >
                  More Details
                </RouterLink>
              </template>
            </Column>
          </DataTable>
        </TabPanel>

        <TabPanel value="activity-logs">
          <DataTable
            :value="activityLogs"
            :loading="isAuditLogsLoading"
            paginator
            :rows="10"
            class="pt-4"
            row-hover
            @row-click="({ data }) => openLogDialog(data)"
          >
            <Column field="action" header="Action" />
            <Column field="actorId" header="Performed By" />
            <Column field="targetId" header="Target" />
            <Column header="Timestamp">
              <template #body="{ data }">{{ formatDate(data.createdAt) }}</template>
            </Column>
            <template #empty>No activity log entries.</template>
          </DataTable>
        </TabPanel>

        <TabPanel value="payment-log">
          <DataTable
            :value="paymentLogs"
            :loading="isAuditLogsLoading"
            paginator
            :rows="10"
            class="pt-4"
            row-hover
            @row-click="({ data }) => openLogDialog(data)"
          >
            <Column field="action" header="Action" />
            <Column field="actorId" header="Performed By" />
            <Column field="targetId" header="Target" />
            <Column header="Timestamp">
              <template #body="{ data }">{{ formatDate(data.createdAt) }}</template>
            </Column>
            <template #empty>No payment log entries.</template>
          </DataTable>
        </TabPanel>
      </TabPanels>
    </Tabs>

    <Dialog
      v-model:visible="isLogDialogOpen"
      modal
      header="Log Details"
      class="w-full max-w-md mx-4"
    >
      <div v-if="selectedLog" class="flex flex-col gap-3">
        <div class="flex justify-between items-center text-sm">
          <span class="text-mist-400">Action</span>
          <span class="font-medium">{{ selectedLog.action }}</span>
        </div>
        <div class="flex justify-between items-center text-sm">
          <span class="text-mist-400">Status</span>
          <Tag
            v-if="selectedLog.status"
            :value="selectedLog.status"
            :severity="selectedLog.status === 'SUCCESS' ? 'success' : 'danger'"
            :pt="{ root: { class: '!bg-transparent border border-current text-xs' } }"
          />
          <span v-else class="font-medium">—</span>
        </div>
        <div class="flex justify-between items-center text-sm">
          <span class="text-mist-400">Actor</span>
          <span class="font-medium">{{ selectedLog.actorId ?? '—' }} ({{ selectedLog.actorType ?? '—' }})</span>
        </div>
        <div class="flex justify-between items-center text-sm">
          <span class="text-mist-400">Target</span>
          <span class="font-medium">{{ selectedLog.targetId ?? '—' }} ({{ selectedLog.targetType ?? '—' }})</span>
        </div>
        <div class="flex justify-between items-center text-sm">
          <span class="text-mist-400">IP Address</span>
          <span class="font-medium">{{ selectedLog.ipAddress ?? '—' }}</span>
        </div>
        <div class="flex justify-between items-center text-sm">
          <span class="text-mist-400">Timestamp</span>
          <span class="font-medium">{{ formatDate(selectedLog.createdAt) }}</span>
        </div>
        <div class="flex flex-col gap-1 text-sm">
          <span class="text-mist-400">User Agent</span>
          <span class="font-medium break-words">{{ selectedLog.userAgent ?? '—' }}</span>
        </div>
        <div v-if="selectedLog.metadata" class="flex flex-col gap-1 text-sm">
          <span class="text-mist-400">Metadata</span>
          <pre
            class="bg-surface-100 dark:bg-[--p-surface-900] rounded-sm p-2 text-xs overflow-x-auto"
          >{{ JSON.stringify(selectedLog.metadata, null, 2) }}</pre>
        </div>
        <div v-if="selectedLog.before" class="flex flex-col gap-1 text-sm">
          <span class="text-mist-400">Before</span>
          <pre
            class="bg-surface-100 dark:bg-[--p-surface-900] rounded-sm p-2 text-xs overflow-x-auto"
          >{{ JSON.stringify(selectedLog.before, null, 2) }}</pre>
        </div>
        <div v-if="selectedLog.after" class="flex flex-col gap-1 text-sm">
          <span class="text-mist-400">After</span>
          <pre
            class="bg-surface-100 dark:bg-[--p-surface-900] rounded-sm p-2 text-xs overflow-x-auto"
          >{{ JSON.stringify(selectedLog.after, null, 2) }}</pre>
        </div>
      </div>
    </Dialog>
  </main>
</template>
