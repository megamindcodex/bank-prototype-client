import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@/api/http.js'
import { useUserStore } from '@/stores/userStore.js'
import { useAccountStore } from '@/stores/accountStore.js'
import { useAdminStore } from '@/stores/adminStore.js'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(null)
  const isAuthenticated = ref(false)

  async function registerRequest(payload) {
    const { data } = await http.post('/auth/register', payload, { _skipAuth: true })
    return data
  }

  async function signinRequest(payload) {
    const res = await http.post('/auth/login', payload, { _skipAuth: true })
    token.value = res.data.accessToken
    isAuthenticated.value = true
    return res.data
  }

  async function resetCodeRequest(payload) {
    const { data } = await http.post('/auth/forgot-password', payload, { _skipAuth: true })
    return data
  }

  async function resetPasswordRequest(payload) {
    const { data } = await http.post('/auth/reset-password', payload, { _skipAuth: true })
    return data
  }

  async function refreshTokenRequest() {
    console.log('refreshing access token...')
    const res = await http.post('/auth/refresh', undefined, { _skipAuth: true })
    token.value = res.data.accessToken
    isAuthenticated.value = true
  }

  async function logoutRequest() {
    await http.post('/auth/logout', undefined, { _skipAuth: true })
    $reset()
  }

  function $reset() {
    token.value = null
    isAuthenticated.value = false

    useUserStore().$reset()
    useAccountStore().$reset()
    useAdminStore().$reset()
  }

  return {
    token,
    isAuthenticated,

    registerRequest,
    signinRequest,
    resetCodeRequest,
    resetPasswordRequest,
    refreshTokenRequest,
    logoutRequest,
    $reset,
  }
})
