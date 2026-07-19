<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useErrorHandler } from '@/composables/useErrorHandler.js'
import { useFormValidation } from '@/composables/useFormValidation'
import { signupSchema } from '@/schemas/authSchemas'
import { successToast } from '@/utils/toastService.js'

import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Divider from 'primevue/divider'
import AuthPageLayout from '@/components/AuthPageLayout.vue'

const router = useRouter()

const authStore = useAuthStore()
const { registerRequest } = authStore
const { handleError } = useErrorHandler()
const { errors, isValid, validate, validateField } = useFormValidation(signupSchema)

const form = reactive({
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
})

const loading = ref(false)

function handleBlur(field) {
  validateField(field, form)
}

async function handleRegister() {
  const valid = validate(form)
  if (!valid) return

  try {
    loading.value = true
    await registerRequest({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      password: form.password,
    })
    successToast('Account created', 'Please log in to continue.')
    router.push('/auth/login')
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
          <h1 class="text-2xl font-bold text-surface-900">Become a member</h1>
          <p class="text-surface-500 mt-1 text-sm">Create your account to get started</p>
        </div>
      </template>

      <template #content>
        <form class="flex flex-col gap-4" @submit.prevent="handleRegister">
          <div class="flex flex-col gap-1">
            <label for="fullName" class="text-sm font-medium text-surface-700">Full name</label>
            <InputText
              id="fullName"
              v-model="form.fullName"
              placeholder="e.g. Emmanuel Kofi Anik"
              class="w-full"
              autocomplete="name"
              @blur="handleBlur('fullName')"
            />
            <span v-if="errors.fullName" class="text-sm text-red-500">{{ errors.fullName }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <label for="email" class="text-sm font-medium text-surface-700">Email</label>
            <InputText
              id="email"
              v-model="form.email"
              type="email"
              placeholder="you@example.com"
              class="w-full"
              autocomplete="email"
              @blur="handleBlur('email')"
            />
            <span v-if="errors.email" class="text-sm text-red-500">{{ errors.email }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <label for="phone" class="text-sm font-medium text-surface-700">Phone number</label>
            <InputText
              id="phone"
              v-model="form.phone"
              type="tel"
              placeholder="e.g. +1 555 123 4567"
              class="w-full"
              autocomplete="tel"
              @blur="handleBlur('phone')"
            />
            <span v-if="errors.phone" class="text-sm text-red-500">{{ errors.phone }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <label for="password" class="text-sm font-medium text-surface-700">Password</label>
            <Password
              id="password"
              v-model="form.password"
              placeholder="••••••••"
              toggle-mask
              class="w-full"
              input-class="w-full"
              :pt="{ pcInputText: { autocomplete: 'new-password' } }"
              @blur="handleBlur('password')"
            />
            <span v-if="errors.password" class="text-sm text-red-500">{{ errors.password }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <label for="confirmPassword" class="text-sm font-medium text-surface-700">Confirm password</label>
            <Password
              id="confirmPassword"
              v-model="form.confirmPassword"
              placeholder="••••••••"
              :feedback="false"
              toggle-mask
              class="w-full"
              input-class="w-full"
              :pt="{ pcInputText: { autocomplete: 'new-password' } }"
              @blur="handleBlur('confirmPassword')"
            />
            <span v-if="errors.confirmPassword" class="text-sm text-red-500">{{ errors.confirmPassword }}</span>
          </div>

          <Button type="submit" label="Create account" class="w-full" :loading="loading" />
        </form>

        <Divider />

        <p class="text-center text-sm text-surface-500">
          Already a member?
          <router-link to="/auth/login" class="text-primary font-medium hover:underline">
            Log In
          </router-link>
        </p>
      </template>
    </Card>
  </AuthPageLayout>
</template>
