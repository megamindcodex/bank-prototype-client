<script setup>
import { useRoute } from 'vue-router'
import Card from 'primevue/card'
import Tag from 'primevue/tag'
import Button from 'primevue/button'
import { ChevronLeftIcon } from '@/components/icons'

const route = useRoute()
const accountNumber = route.params.accountNumber
</script>

<template>
  <main class="p-6 flex flex-col gap-6">
    <div class="flex items-center gap-1">
      <Button text @click="$router.push('/dashboard')">
        <template #icon>
          <ChevronLeftIcon :size="18" />
        </template>
      </Button>
      <span class="text-lg font-semibold">Account Details</span>
    </div>

    <Card>
      <template #content>
        <div class="flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <span class="text-surface-500 text-sm">Account number</span>
            <span class="font-mono font-medium">{{ accountNumber }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-surface-500 text-sm">Account type</span>
            <Tag value="Checking" severity="info" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-surface-500 text-sm">Status</span>
            <Tag value="Active" severity="success" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-surface-500 text-sm">Balance</span>
            <span class="text-xl font-semibold">$0.00</span>
          </div>
        </div>
      </template>
    </Card>
  </main>
</template>
