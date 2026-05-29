import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@/api/http.js'
export const useUserStore = defineStore('user', () => {
  const userData = ref(null)

  async function getUserDataRequest() {
    const res = await http.get('/api/user')
    userData.value = res.data
  }

  return {
    userData,
    getUserDataRequest,
  }
})
