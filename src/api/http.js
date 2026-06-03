import axios from 'axios'
import { useAuthStore } from '@/stores/authStore.js'
import { NetworkError, RequestTimeoutError, ApiError } from '@/error/errors.js'
import router from '@/router'
import { storeToRefs } from 'pinia'

// pre-configured axios instance with base URL, timeout, and default headers
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})


http.interceptors.request.use((config) => {
  // attach access token for authenticated requests, unless _skipAuth is set as true in the request config (for login/signup/refresh endpoints)
  if (!config._skipAuth) {
    const { token } = storeToRefs(useAuthStore())
    if (token.value) config.headers.Authorization = `Bearer ${token.value}` // attach access token if available and not skipped
  }
  return config
})

// defined once, outside — not recreated on every error
http.interceptors.response.use(
  (res) => res,

  async (error) => {
    if (!error.response) {
      if (error.code === 'ECONNABORTED') {
        throw new RequestTimeoutError(error.message)
      }

      throw new NetworkError(error.message)
    }

    const authStore = useAuthStore()
    const { token } = storeToRefs(authStore)
    const { refreshTokenRequest } = authStore

    const { status, data } = error.response
    const code = data?.code

    const shouldRefresh =
      code === 'INVALID_ACCESS_TOKEN' ||
      code === 'MISSING_ACCESS_TOKEN'

    const onProtectedRoute = !!router.currentRoute.value.meta.requiresAuth

    if (code === 'SESSION_EXPIRED') {
      if (onProtectedRoute) router.push('/auth/login')
      throw new ApiError(data?.message ?? error.message, status, code)
    }

    if (shouldRefresh) {
      if (error.config._retry) {
        if (onProtectedRoute) router.push('/auth/login')
        throw new ApiError(data?.message ?? error.message, status, code)
      }

      error.config._retry = true

      try {
        await refreshTokenRequest()

        error.config.headers = error.config.headers || {}

        error.config.headers.Authorization =
          `Bearer ${token.value}`

        return http.request(error.config)

      } catch {
        if (onProtectedRoute) router.push('/auth/login')

        throw new ApiError(data?.message ?? error.message, status, code)
      }
    }

    if (code === 'VALIDATION_ERROR') {
      throw new ApiError(data?.message ?? error.message, status, code, data?.issues)
    }

    throw new ApiError(data?.message ?? error.message, status, code)
  }
)

export default http