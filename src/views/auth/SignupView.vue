<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFormValidation } from '@/composables/useFormValidation'
import { signupSchema } from '@/schemas/authSchemas'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Divider from 'primevue/divider'
import AuthPageLayout from '@/components/AuthPageLayout.vue'

const router = useRouter()
const { errors, isValid, validateField } = useFormValidation(signupSchema)

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)

async function handleSignup() {
  loading.value = true
  // TODO: call auth store/composable
  loading.value = false
}
</script>

<template>
  <AuthPageLayout>
    <Card class="w-full max-w-md shadow-lg">
      <template #header>
        <div class="px-6 pt-6 text-center">
          <h1 class="text-2xl font-bold text-surface-900">Create an account</h1>
          <p class="text-surface-500 mt-1 text-sm">Start banking smarter today</p>
        </div>
      </template>

      <template #content>
        <form class="flex flex-col gap-4" @submit.prevent="handleSignup">
          <div class="flex flex-col gap-1">
            <label for="fullName" class="text-sm font-medium text-surface-700">Full name</label>
            <InputText
              id="fullName"
              v-model="fullName"
              placeholder="John Doe"
              class="w-full"
              autocomplete="name"
              @blur="validateField('fullName', { fullName, email, password, confirmPassword })"
            />
            <span v-if="errors.fullName" class="text-sm text-red-500">{{ errors.fullName }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <label for="email" class="text-sm font-medium text-surface-700">Email</label>
            <InputText
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full"
              autocomplete="email"
              @blur="validateField('email', { fullName, email, password, confirmPassword })"
            />
            <span v-if="errors.email" class="text-sm text-red-500">{{ errors.email }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <label for="password" class="text-sm font-medium text-surface-700">Password</label>
            <Password
              id="password"
              v-model="password"
              placeholder="••••••••"
              toggle-mask
              class="w-full"
              input-class="w-full"
              :pt="{ pcInputText: { autocomplete: 'new-password' } }"
              @blur="validateField('password', { fullName, email, password, confirmPassword })"
            />
            <span v-if="errors.password" class="text-sm text-red-500">{{ errors.password }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <label for="confirmPassword" class="text-sm font-medium text-surface-700">
              Confirm password
            </label>
            <Password
              id="confirmPassword"
              v-model="confirmPassword"
              placeholder="••••••••"
              :feedback="false"
              toggle-mask
              class="w-full"
              input-class="w-full"
              :pt="{ pcInputText: { autocomplete: 'new-password' } }"
              @blur="validateField('confirmPassword', { fullName, email, password, confirmPassword })"
            />
            <span v-if="errors.confirmPassword" class="text-sm text-red-500">{{ errors.confirmPassword }}</span>
          </div>

          <Button
            type="submit"
            label="Create account"
            class="w-full"
            :loading="loading"
            :disabled="!isValid"
          />
        </form>

        <Divider />

        <p class="text-center text-sm text-surface-500">
          Already have an account?
          <router-link to="/auth/login" class="text-primary font-medium hover:underline">
            Sign in
          </router-link>
        </p>
      </template>
    </Card>
  </AuthPageLayout>
</template>
