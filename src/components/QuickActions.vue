<script setup>
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import { IconPlus, IconSend } from '@/components/icons'

const router = useRouter()
</script>

<template>
  <div class="flex gap-3 w-full px-4">
    <Button
      label="Transfer"
      class="flex-1 rounded-none!"
      size="large"
      @click="router.push('/dashboard/transfer')"
    >
      <template #icon>
        <IconSend :size="16" />
      </template>
    </Button>
    <Button
      label="Fund Account"
      outlined
      class="flex-1 rounded-none!"
      size="large"
      @click="router.push('/dashboard/deposit')"
    >
      <template #icon>
        <IconPlus :size="16" />
      </template>
    </Button>
  </div>
</template>
