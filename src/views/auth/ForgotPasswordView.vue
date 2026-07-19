<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useErrorHandler } from '@/composables/useErrorHandler.js'
import { useFormValidation } from '@/composables/useFormValidation'
import { forgotPasswordSchema } from '@/schemas/authSchemas'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Message from 'primevue/message'
import AuthPageLayout from '@/components/AuthPageLayout.vue'

const router = useRouter()

const authStore = useAuthStore()
const { resetCodeRequest } = authStore
const { handleError } = useErrorHandler()
const { errors, isValid, validateField } = useFormValidation(forgotPasswordSchema)

const email = ref('')
const loading = ref(false)
const submitted = ref(false)

async function handleSubmit() {
  try {
    loading.value = true
    await resetCodeRequest({ identifier: email.value })
    submitted.value = true
  } catch (err) {
    handleError(err)
  } finally {
    loading.value = false
  }
}

function goToResetPassword() {
  router.push({ path: '/auth/reset-password', query: { identifier: email.value } })
}
</script>

<template>
  <AuthPageLayout>
    <Card class="w-full max-w-md shadow-lg">
      <template #header>
        <div class="px-6 pt-6 text-center">
          <h1 class="text-2xl font-bold text-surface-900">Reset your password</h1>
          <p class="text-surface-500 mt-1 text-sm">
            Enter your email and we'll send you a reset code
          </p>
        </div>
      </template>

      <template #content>
        <template v-if="submitted">
          <Message severity="success" :closable="false" class="mb-4">
            We've sent a reset code to your email.
          </Message>
          <Button label="I have my code" class="w-full" @click="goToResetPassword" />
        </template>

        <form v-else class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <div class="flex flex-col gap-1">
            <label for="email" class="text-sm font-medium text-surface-700">Email</label>
            <InputText
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full"
              autocomplete="email"
              @blur="validateField('email', { email })"
            />
            <span v-if="errors.email" class="text-sm text-red-500">{{ errors.email }}</span>
          </div>

          <Button
            type="submit"
            label="Send reset code"
            class="w-full"
            :loading="loading"
            :disabled="!isValid"
          />
        </form>

        <div class="mt-4 text-center">
          <router-link to="/auth/login" class="text-sm text-primary hover:underline">
            Back to sign in
          </router-link>
        </div>
      </template>
    </Card>
  </AuthPageLayout>
</template>
