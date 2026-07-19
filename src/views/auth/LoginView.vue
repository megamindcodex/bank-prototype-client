<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useErrorHandler } from '@/composables/useErrorHandler.js'
import { useFormValidation } from '@/composables/useFormValidation'
import { loginSchema } from '@/schemas/authSchemas'
import { successToast } from '@/utils/toastService.js'

import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Divider from 'primevue/divider'
import AuthPageLayout from '@/components/AuthPageLayout.vue'

const router = useRouter()

const authStore = useAuthStore()
const { signinRequest } = authStore
const { handleError } = useErrorHandler()
const { errors, isValid, validate, validateField } = useFormValidation(loginSchema)

const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
  try {
    loading.value = true
    await signinRequest({ identifier: email.value, password: password.value })
    successToast('Welcome back', 'You have been logged in.')
    router.push('/dashboard')
  } catch (err) {
    handleError(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthPageLayout>
    <Card class="w-full max-w-md shadow-lg">
      <template #header>
        <div class="px-6 pt-6 text-center">
          <h1 class="text-2xl font-bold text-surface-900">Welcome back</h1>
          <p class="text-surface-500 mt-1 text-sm">Sign in to your account</p>
        </div>
      </template>

      <template #content>
        <form class="flex flex-col gap-4" @submit.prevent="handleLogin">
          <div class="flex flex-col gap-1">
            <label for="email" class="text-sm font-medium text-surface-700">Email</label>
            <InputText
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full"
              autocomplete="email"
              @blur="validateField('email', { email, password })"
            />
            <span v-if="errors.email" class="text-sm text-red-500">{{ errors.email }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <label for="password" class="text-sm font-medium text-surface-700">Password</label>
            <Password
              id="password"
              v-model="password"
              placeholder="••••••••"
              :feedback="false"
              toggle-mask
              class="w-full"
              input-class="w-full"
              :pt="{ pcInputText: { autocomplete: 'current-password' } }"
              @blur="validateField('password', { email, password })"
            />
            <span v-if="errors.password" class="text-sm text-red-500">{{ errors.password }}</span>
          </div>

          <div class="text-right">
            <router-link to="/auth/forgot-password" class="text-sm text-primary hover:underline">
              Forgot password?
            </router-link>
          </div>

          <Button type="submit" label="Sign in" class="w-full" :loading="loading" :disabled="!isValid" />
        </form>

        <Divider />

        <p class="text-center text-sm text-surface-500">
          Not a member yet?
          <router-link to="/auth/register" class="text-primary font-medium hover:underline">
            Become a Member
          </router-link>
        </p>
      </template>
    </Card>
  </AuthPageLayout>
</template>
