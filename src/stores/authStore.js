import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@/api/http.js'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(null)

  async function signupRequest(payload) {
    const { data } = await http.post('/auth/register', payload, { _skipAuth: true })
    return data
  }

  async function signinRequest(payload) {
    const res = await http.post('/auth/login', payload, { _skipAuth: true })
    console.log("login response data: ", res)
    token.value = res.data.accessToken
    console.log("AccessToken: ", token.value)
    return res.data
  }

  async function resetCodeRequest(payload) {
    const { data } = await http.post('/auth/reset-code', payload, { _skipAuth: true })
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
  }

  return {
    token,

    signupRequest,
    signinRequest,
    resetCodeRequest,
    resetPasswordRequest,
    refreshTokenRequest,
  }
})
