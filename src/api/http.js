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
  // credentials: include,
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
  // no envelope — the backend returns the flat payload directly, so callers use res.data as-is
  (res) => res,

  async (error) => {
    if (!error.response) {
      console.log('Network error (no response received):', {
        url: (error.config?.baseURL ?? '') + (error.config?.url ?? ''),
        method: error.config?.method,
        code: error.code,
        message: error.message,
      })

      if (error.code === 'ECONNABORTED') {
        throw new RequestTimeoutError(error.message)
      }


      throw new NetworkError(error.message)
    }


    const authStore = useAuthStore()
    const { token } = storeToRefs(authStore)
    const { refreshTokenRequest } = authStore

    const { status, data } = error.response
    // error body is { code, message, details? } directly at the top level — no wrapper
    const code = data?.code
    const message = data?.message
    const details = data?.details

    const shouldRefresh =
      code === 'ACCESS_TOKEN_EXPIRED' ||
      code === 'ACCESS_TOKEN_INVALID' ||
      code === 'ACCESS_TOKEN_MISSING'

    const onProtectedRoute = !!router.currentRoute.value.meta.requiresAuth

    if (code === 'SESSION_NOT_FOUND') {
      authStore.$reset()
      if (onProtectedRoute) router.push('/auth/login')
      throw new ApiError(message ?? error.message, status, code)
    }

    if (shouldRefresh) {
      if (error.config._retry) {
        if (onProtectedRoute) router.push('/auth/login')
        throw new ApiError(message ?? error.message, status, code)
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

        throw new ApiError(message ?? error.message, status, code)
      }
    }

    if (code === 'VALIDATION_ERROR') {
      throw new ApiError(message ?? error.message, status, code, details)
    }


    console.log('API error:', { status, code, message, details })
    throw new ApiError(message ?? error.message, status, code)
  }
)

export default http