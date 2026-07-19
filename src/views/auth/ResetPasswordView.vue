<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useErrorHandler } from '@/composables/useErrorHandler.js'
import { useFormValidation } from '@/composables/useFormValidation'
import { resetPasswordSchema } from '@/schemas/authSchemas'
import { successToast } from '@/utils/toastService.js'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Message from 'primevue/message'
import AuthPageLayout from '@/components/AuthPageLayout.vue'

const route = useRoute()
const router = useRouter()
const identifier = computed(() => route.query.identifier ?? null)

const authStore = useAuthStore()
const { resetPasswordRequest } = authStore
const { handleError } = useErrorHandler()
const { errors, isValid, validateField } = useFormValidation(resetPasswordSchema)

const resetCode = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const submitted = ref(false)

async function handleSubmit() {
  try {
    loading.value = true
    await resetPasswordRequest({
      identifier: identifier.value,
      resetCode: resetCode.value,
      newPassword: password.value,
    })
    submitted.value = true
    successToast('success', 'Password reset successful')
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
          <h1 class="text-2xl font-bold text-surface-900">Set a new password</h1>
          <p class="text-surface-500 mt-1 text-sm">
            Enter the code we sent you and choose a strong password
          </p>
        </div>
      </template>

      <template #content>
        <Message v-if="submitted" severity="success" :closable="false" class="mb-4">
          Your password has been updated. You can now sign in.
        </Message>

        <Message v-if="!identifier && !submitted" severity="warn" :closable="false" class="mb-4">
          Missing email/phone. Please request a new reset code.
        </Message>

        <form v-if="!submitted" class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <div class="flex flex-col gap-1">
            <label for="reset-code" class="text-sm font-medium text-surface-700">Reset code</label>
            <InputText
              id="reset-code"
              v-model="resetCode"
              placeholder="6-digit code"
              class="w-full"
              @blur="validateField('resetCode', { resetCode, password, confirmPassword })"
            />
            <small v-if="errors.resetCode" class="text-red-500">{{ errors.resetCode }}</small>
          </div>

          <div class="flex flex-col gap-1">
            <label for="password" class="text-sm font-medium text-surface-700">New password</label>
            <Password
              id="password"
              v-model="password"
              class="w-full"
              input-class="w-full"
              :feedback="true"
              toggle-mask
              :pt="{ pcInputText: { autocomplete: 'new-password' } }"
              placeholder="Enter new password"
              @blur="validateField('password', { resetCode, password, confirmPassword })"
            />
            <small v-if="errors.password" class="text-red-500">{{ errors.password }}</small>
          </div>

          <div class="flex flex-col gap-1">
            <label for="confirm-password" class="text-sm font-medium text-surface-700">
              Confirm password
            </label>
            <Password
              id="confirm-password"
              v-model="confirmPassword"
              class="w-full"
              input-class="w-full"
              :feedback="false"
              toggle-mask
              :pt="{ pcInputText: { autocomplete: 'new-password' } }"
              placeholder="Re-enter new password"
              :invalid="!!errors.confirmPassword"
              @blur="validateField('confirmPassword', { resetCode, password, confirmPassword })"
            />
            <small v-if="errors.confirmPassword" class="text-red-500">{{ errors.confirmPassword }}</small>
          </div>

          <Button
            type="submit"
            label="Reset password"
            class="w-full"
            :loading="loading"
            :disabled="!isValid || !identifier"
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
