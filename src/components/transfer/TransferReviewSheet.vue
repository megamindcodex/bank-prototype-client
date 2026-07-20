<script setup>
import { computed } from 'vue'

const visible = defineModel('visible', { type: Boolean, default: false })

const props = defineProps({
  fromAccount: { type: Object, default: null },
  receiverAccountNumber: { type: String, default: '' },
  receiverAccountName: { type: String, default: '' },
  amount: { type: Number, default: null },
  narration: { type: String, default: '' },
  loading: { type: Boolean, default: false },
})

defineEmits(['confirm'])

const maskedReceiver = computed(() => {
  const value = props.receiverAccountNumber
  return value.length > 4 ? `****${value.slice(-4)}` : value
})

const wholeAmount = computed(() => Math.trunc(props.amount ?? 0).toLocaleString('en-US'))
const centsAmount = computed(() => {
  const cents = Math.round(((props.amount ?? 0) % 1) * 100)
  return String(cents).padStart(2, '0')
})
</script>

<template>
  <Drawer
    v-model:visible="visible"
    position="bottom"
    class="!rounded-t-[28px] !h-auto !max-h-[90vh]"
  >
    <template #header>
      <div>
        <h2 class="text-xl font-bold text-primary">Review transfer</h2>
        <p class="text-sm text-surface-500 mt-0.5">Double-check the details before confirming</p>
      </div>
    </template>

    <div class="flex flex-col items-center gap-2 mb-6">
      <span class="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
        <i class="pi pi-user text-2xl"></i>
      </span>
      <p class="text-xs font-bold uppercase tracking-wide text-surface-500">Sending to</p>
      <p class="text-base font-bold text-primary">{{ receiverAccountName }}</p>
      <p class="text-sm text-surface-500">Account {{ maskedReceiver }}</p>
    </div>

    <p class="text-center text-[40px] font-bold text-primary mb-6 leading-none">
      ${{ wholeAmount }}<span class="text-surface-400">.{{ centsAmount }}</span>
    </p>

    <div class="flex flex-col gap-3 pt-4 border-t border-surface-200 mb-6">
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm text-surface-500">From</span>
        <span class="text-sm font-semibold text-right">{{ fromAccount?.name }}</span>
      </div>
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm text-surface-500">To name</span>
        <span class="text-sm font-semibold text-right">{{ receiverAccountName }}</span>
      </div>
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm text-surface-500">To account</span>
        <span class="text-sm font-semibold text-right">{{ maskedReceiver }}</span>
      </div>
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm text-surface-500">Message</span>
        <span class="text-sm font-semibold text-right">{{ narration || '—' }}</span>
      </div>
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm text-surface-500">Transfer fee</span>
        <span class="text-sm font-semibold text-right">$0.00</span>
      </div>
    </div>

    <Button
      label="Confirm"
      size="large"
      class="w-full rounded-full!"
      :loading="loading"
      @click="$emit('confirm')"
    />
  </Drawer>
</template>
