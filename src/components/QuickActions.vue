<script setup>
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import { IconPlus, IconSend } from '@/components/icons'

const router = useRouter()
</script>

<template>
  <div class="flex flex-col gap-3 w-full px-4">
    <div class="flex flex-wrap gap-3">
      <Button
        label="Fiat Deposit"
        outlined
        class="flex-1 basis-auto rounded-none!"
        size="large"
        @click="router.push('/dashboard/deposit/fiat')"
      >
        <template #icon>
          <IconPlus :size="16" />
        </template>
      </Button>
      <Button
        label="Crypto Deposit"
        outlined
        class="flex-1 basis-auto rounded-none!"
        size="large"
        @click="router.push('/dashboard/deposit/crypto')"
      >
        <template #icon>
          <IconPlus :size="16" />
        </template>
      </Button>
    </div>
    <div class="w-full">
      <Button
        label="Transfer"
        class="w-full flex-1 sm:max-w-103 rounded-none!"
        size="large"
        @click="router.push('/dashboard/transfer')"
      >
        <template #icon>
          <IconSend :size="16" />
        </template>
      </Button>
    </div>
  </div>
</template>
