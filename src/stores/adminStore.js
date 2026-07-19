import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import http from '@/api/http.js'

// Activity Logs and Payment Log are not separate requests — both tabs are just filtered
// views over the same auditLogs list, split by whether the entry's action looks
// payment-related (see AuditLog.action codes in backend002/reference.md, e.g.
// TRANSFER_COMPLETED, WITHDRAWAL_COMPLETED).
const PAYMENT_ACTION_KEYWORDS = ['TRANSFER', 'WITHDRAW', 'DEPOSIT', 'PAYMENT']

export const useAdminStore = defineStore('admin', () => {
  const users = ref([])
  const usersTotal = ref(0)
  const selectedUser = ref(null)
  const auditLogs = ref([])
  const isAuditLogsLoading = ref(false)

  const paymentLogs = computed(() =>
    auditLogs.value.filter((entry) =>
      PAYMENT_ACTION_KEYWORDS.some((keyword) => entry.action?.includes(keyword))
    )
  )

  const activityLogs = computed(() =>
    auditLogs.value.filter(
      (entry) => !PAYMENT_ACTION_KEYWORDS.some((keyword) => entry.action?.includes(keyword))
    )
  )

  async function getUsersRequest({ page = 1, limit = 100, role, verified, isActive } = {}) {
    const res = await http.get('/admin/users', { params: { page, limit, role, verified, isActive } })
    users.value = res.data.users
    usersTotal.value = res.data.total
  }

  async function getUserByIdRequest(userId) {
    const res = await http.get(`/user/users/${userId}`)
    selectedUser.value = res.data.user
  }

  async function verifyKycRequest(userId, payload) {
    const { data } = await http.patch(`/kyc/${userId}/verify`, payload)
    return data
  }

  async function getAuditLogsRequest(
    { page = 1, limit = 100, action, actorId, actorType, targetId, targetType, status, from, to } = {}
  ) {
    const res = await http.get('/admin/audit-logs', {
      params: { page, limit, action, actorId, actorType, targetId, targetType, status, from, to },
    })
    auditLogs.value = res.data.logs
  }

  function $reset() {
    users.value = []
    usersTotal.value = 0
    selectedUser.value = null
    auditLogs.value = []
    isAuditLogsLoading.value = false
  }

  return {
    users,
    usersTotal,
    selectedUser,
    auditLogs,
    isAuditLogsLoading,
    paymentLogs,
    activityLogs,
    getUsersRequest,
    getUserByIdRequest,
    verifyKycRequest,
    getAuditLogsRequest,
    $reset,
  }
})
