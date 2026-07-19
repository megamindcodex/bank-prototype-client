import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@/api/http.js'
export const useUserStore = defineStore('user', () => {
  const userData = ref(null)

  async function getUserDataRequest() {
    const res = await http.get('/user/me')
    userData.value = res.data.user
  }

  async function completeKycRegistrationRequest(payload) {
    const { data } = await http.post('/kyc/complete-registration', payload)
    return data
  }

  function $reset() {
    userData.value = null
  }

  return {
    userData,
    getUserDataRequest,
    completeKycRegistrationRequest,
    $reset,
  }
})
