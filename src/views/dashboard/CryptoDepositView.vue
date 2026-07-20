<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { IconChevronLeft } from '@/components/icons'
import CryptoAmountStep from '@/components/deposit/CryptoAmountStep.vue'
import CryptoPaymentStep from '@/components/deposit/CryptoPaymentStep.vue'

const router = useRouter()

const step = ref(1)
const usdAmount = ref('')
const currency = ref(null)
const walletAddress = ref('')

const cryptoAmount = computed(() => {
  const usd = parseFloat(usdAmount.value)
  if (!currency.value || !usd || usd <= 0) return null
  return usd / currency.value.price
})

const canProceed = computed(() => !!currency.value && !!cryptoAmount.value)

function generateFakeAddress() {
  // TODO: request a real deposit address from Tatum instead of generating one locally
  const chars = '0123456789abcdef'
  let address = '0x'
  for (let i = 0; i < 40; i++) address += chars[Math.floor(Math.random() * chars.length)]
  return address
}

function handleProceed() {
  if (!canProceed.value) return
  walletAddress.value = generateFakeAddress()
  step.value = 2
}

function handleBack() {
  if (step.value === 2) {
    step.value = 1
    return
  }
  router.back()
}
</script>

<template>
  <main class="w-full max-w-xl mx-auto min-h-screen pb-24 md:pb-8">
    <div class="flex items-center gap-3 px-4 pt-4 pb-2">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="handleBack"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">Deposit Crypto</h1>
    </div>

    <div class="overflow-x-hidden">
      <div
        class="flex transition-transform duration-300 ease-out"
        :style="{ width: '200%', transform: step === 2 ? 'translateX(-50%)' : 'translateX(0)' }"
      >
        <div class="w-1/2 shrink-0 px-4">
          <CryptoAmountStep
            v-model:usd-amount="usdAmount"
            v-model:currency="currency"
            :crypto-amount="cryptoAmount"
            :can-proceed="canProceed"
            @proceed="handleProceed"
          />
        </div>
        <div class="w-1/2 shrink-0 px-4">
          <CryptoPaymentStep
            v-if="currency"
            :currency="currency"
            :usd-amount="usdAmount"
            :crypto-amount="cryptoAmount"
            :wallet-address="walletAddress"
          />
        </div>
      </div>
    </div>
  </main>
</template>
