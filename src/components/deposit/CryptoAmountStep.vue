<script setup>
import { ref, watch } from 'vue'
import { useCurrencyInput } from 'vue-currency-input'
import { mockCryptoCurrencies } from '@/data/mockCryptoCurrencies'
import { IconEth, IconBnb, IconUsdt, IconUsdc } from '@/components/icons'

const usdAmount = defineModel('usdAmount', { type: String, default: '' })
const currency = defineModel('currency', { type: Object, default: null })

defineProps({
  cryptoAmount: { type: Number, default: null },
  canProceed: { type: Boolean, default: false },
})
defineEmits(['proceed'])

const iconComponents = { ETH: IconEth, BNB: IconBnb, USDT: IconUsdt, USDC: IconUsdc }

const { inputRef: amountInputRef, numberValue: usdNumberValue } = useCurrencyInput({
  currency: 'USD',
  currencyDisplay: 'hidden',
  precision: 2,
  autoDecimalDigits: false,
  hideGroupingSeparatorOnFocus: false,
})

watch(usdNumberValue, (value) => {
  usdAmount.value = value != null ? String(value) : ''
})

const open = ref(false)

function select(option) {
  currency.value = option
  open.value = false
}
</script>

<template>
  <div class="pt-1 flex flex-col gap-3.5">
    <div class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2.5">Amount (USD)</p>
      <div class="flex items-baseline gap-1">
        <span class="text-[26px] font-bold text-primary">$</span>
        <input
          ref="amountInputRef"
          type="text"
          inputmode="decimal"
          placeholder="0.00"
          class="w-full text-[26px] font-bold text-primary outline-none bg-transparent"
        />
      </div>
    </div>

    <div class="relative bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2.5">Send As</p>

      <button type="button" class="w-full flex items-center justify-between gap-3" @click="open = !open">
        <span class="flex items-center gap-2.5 min-w-0">
          <span
            class="w-[34px] h-[34px] rounded-full flex items-center justify-center shrink-0"
            :style="{ background: currency ? currency.color : 'var(--color-surface-200)' }"
          >
            <component :is="iconComponents[currency.symbol]" v-if="currency" :size="17" />
            <i v-else class="pi pi-question-circle text-primary"></i>
          </span>
          <span class="text-left min-w-0">
            <p class="text-[15px] font-semibold text-primary truncate">
              {{ currency ? currency.name : 'Choose crypto' }}
            </p>
            <p class="text-xs text-surface-500">{{ currency ? currency.symbol : 'Tap to select' }}</p>
          </span>
        </span>
        <span class="flex items-center gap-2 shrink-0">
          <span v-if="cryptoAmount" class="text-sm font-semibold text-teal-600 whitespace-nowrap">
            {{ cryptoAmount.toFixed(currency.decimals) }} {{ currency.symbol }}
          </span>
          <i class="pi pi-chevron-down text-surface-500 transition-transform" :class="{ 'rotate-180': open }"></i>
        </span>
      </button>

      <div
        v-if="open"
        class="absolute left-4 right-4 top-full mt-2 z-20 bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-xl shadow-lg p-2 flex flex-col gap-1"
      >
        <button
          v-for="option in mockCryptoCurrencies"
          :key="option.symbol"
          type="button"
          class="w-full flex items-center gap-2.5 px-2 py-2.5 rounded-lg hover:bg-primary/5 text-left"
          @click="select(option)"
        >
          <span class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" :style="{ background: option.color }">
            <component :is="iconComponents[option.symbol]" :size="15" />
          </span>
          <span>
            <p class="text-sm font-semibold text-primary">{{ option.name }}</p>
            <p class="text-xs text-surface-500">{{ option.symbol }} · ~${{ option.price.toLocaleString() }}.00</p>
          </span>
        </button>
      </div>
    </div>

    <Button label="Proceed" size="large" class="rounded-full! mt-1" :disabled="!canProceed" @click="$emit('proceed')" />
  </div>
</template>
