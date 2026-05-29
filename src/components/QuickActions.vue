<script setup>
import { useRouter } from 'vue-router'
import Button from 'primevue/button'

const router = useRouter()
</script>

<template>
  <div class="flex gap-3 w-full px-4">
    <Button
      label="Transfer"
      outlined
      class="flex-1 rounded-none!"
      size="large"
      @click="router.push('/dashboard/transfer')"
    />
    <Button
      label="Fund Account"
      class="flex-1 rounded-none!"
      size="large"
      @click="router.push('/dashboard/deposit')"
    />
  </div>
</template>
