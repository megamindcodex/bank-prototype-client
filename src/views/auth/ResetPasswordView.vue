<script setup>
import { ref } from 'vue'
import { useFormValidation } from '@/composables/useFormValidation'
import { resetPasswordSchema } from '@/schemas/authSchemas'
import { useRoute } from 'vue-router'
import Card from 'primevue/card'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Message from 'primevue/message'
import AuthPageLayout from '@/components/AuthPageLayout.vue'

const route = useRoute()
const token = computed(() => route.query.token ?? null)

const { errors, isValid, validateField } = useFormValidation(resetPasswordSchema)

const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const submitted = ref(false)

async function handleSubmit() {
  loading.value = true
  // TODO: call auth store/composable with token.value and password.value
  loading.value = false
  submitted.value = true
}
</script>

<template>
  <AuthPageLayout>
    <Card class="w-full max-w-md shadow-lg">
      <template #header>
        <div class="px-6 pt-6 text-center">
          <h1 class="text-2xl font-bold text-surface-900">Set a new password</h1>
          <p class="text-surface-500 mt-1 text-sm">
            Choose a strong password for your account
          </p>
        </div>
      </template>

      <template #content>
        <Message v-if="submitted" severity="success" :closable="false" class="mb-4">
          Your password has been updated. You can now sign in.
        </Message>

        <Message v-if="!token && !submitted" severity="warn" :closable="false" class="mb-4">
          Invalid or missing reset token. Please request a new reset link.
        </Message>

        <form v-if="!submitted" class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <Message v-if="error" severity="error" :closable="false" class="mb-2">
            {{ error }}
          </Message>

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
              @blur="validateField('password', { password, confirmPassword })"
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
              @blur="validateField('confirmPassword', { password, confirmPassword })"
            />
            <small v-if="errors.confirmPassword" class="text-red-500">{{ errors.confirmPassword }}</small>
          </div>

          <Button
            type="submit"
            label="Reset password"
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
