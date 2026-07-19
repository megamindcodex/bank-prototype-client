<script setup>
import { ref, watch, onMounted } from 'vue'
import { IconCopy, IconEth, IconBnb, IconUsdt, IconUsdc } from '@/components/icons'

const props = defineProps({
  currency: { type: Object, required: true },
  usdAmount: { type: String, default: '' },
  cryptoAmount: { type: Number, default: null },
  walletAddress: { type: String, default: '' },
})

const iconComponents = { ETH: IconEth, BNB: IconBnb, USDT: IconUsdt, USDC: IconUsdc }

const qrCanvas = ref(null)
const copied = ref(false)
const confirmed = ref(false)

function seededRandom(seed) {
  let s = seed
  return function () {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function hashString(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) >>> 0
  return hash
}

// Draws a decorative QR-like pattern seeded from the address — not a real,
// scannable QR code. TODO: replace with a real QR code + deposit address from Tatum.
function drawFakeQr(address) {
  const canvas = qrCanvas.value
  if (!canvas || !address) return
  const ctx = canvas.getContext('2d')
  const size = canvas.width
  const modules = 21
  const cell = size / modules
  const rand = seededRandom(hashString(address))

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, size, size)

  function drawFinder(cx, cy) {
    ctx.fillStyle = '#0e2a4a'
    ctx.fillRect(cx * cell, cy * cell, 7 * cell, 7 * cell)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect((cx + 1) * cell, (cy + 1) * cell, 5 * cell, 5 * cell)
    ctx.fillStyle = '#0e2a4a'
    ctx.fillRect((cx + 2) * cell, (cy + 2) * cell, 3 * cell, 3 * cell)
  }

  ctx.fillStyle = '#0e2a4a'
  for (let y = 0; y < modules; y++) {
    for (let x = 0; x < modules; x++) {
      const inTopLeft = x < 8 && y < 8
      const inTopRight = x > modules - 9 && y < 8
      const inBottomLeft = x < 8 && y > modules - 9
      if (inTopLeft || inTopRight || inBottomLeft) continue
      if (rand() > 0.55) ctx.fillRect(x * cell, y * cell, cell, cell)
    }
  }

  drawFinder(0, 0)
  drawFinder(modules - 7, 0)
  drawFinder(0, modules - 7)
}

onMounted(() => drawFakeQr(props.walletAddress))
watch(() => props.walletAddress, (address) => drawFakeQr(address))

async function copyAddress() {
  await navigator.clipboard.writeText(props.walletAddress)
  copied.value = true
  setTimeout(() => (copied.value = false), 1800)
}

function confirmPayment() {
  // TODO: replace with real deposit-status confirmation once Tatum is integrated
  confirmed.value = true
}
</script>

<template>
  <div class="pt-1 flex flex-col gap-3.5">
    <div class="mb-1">
      <p class="text-[15px] font-semibold text-primary">Send {{ currency.symbol }}</p>
      <p class="text-xs text-surface-500 mt-0.5">Send to the address below to complete your deposit</p>
    </div>

    <div class="bg-primary/5 rounded-2xl p-4 flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold text-primary-hover mb-1">You're depositing</p>
        <p class="text-xl font-bold text-primary">${{ Number(usdAmount || 0).toFixed(2) }}</p>
        <p class="text-sm text-surface-500 mt-1">
          {{ (cryptoAmount ?? 0).toFixed(currency.decimals) }} {{ currency.symbol }}
        </p>
      </div>
      <span class="w-9 h-9 rounded-full flex items-center justify-center shrink-0" :style="{ background: currency.color }">
        <component :is="iconComponents[currency.symbol]" :size="18" />
      </span>
    </div>

    <div class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-5 flex items-center justify-center">
      <canvas ref="qrCanvas" width="180" height="180" class="rounded-lg"></canvas>
    </div>

    <div class="bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 mb-2.5">Wallet Address</p>
      <div class="flex items-center justify-between gap-2.5">
        <p class="font-mono text-[13px] text-primary break-all leading-relaxed">{{ walletAddress }}</p>
        <button
          type="button"
          class="w-8 h-8 rounded-full border border-surface-200 flex items-center justify-center shrink-0"
          :class="copied ? 'text-teal-600' : 'text-surface-500'"
          aria-label="Copy address"
          @click="copyAddress"
        >
          <IconCopy :size="15" :stroke-width="1.8" />
        </button>
      </div>
      <p class="text-xs font-semibold text-teal-600 mt-2 h-4">{{ copied ? 'Address copied' : '' }}</p>
    </div>

    <div class="flex gap-2 bg-amber-500/10 rounded-2xl p-3.5">
      <span class="shrink-0">⚠️</span>
      <p class="text-xs text-amber-800 leading-relaxed">
        Only send {{ currency.symbol }} to this address. Sending any other asset may result in
        permanent loss of funds.
      </p>
    </div>

    <Button
      :label="confirmed ? 'Payment Confirmed' : 'Confirm Payment'"
      :severity="confirmed ? 'success' : undefined"
      size="large"
      class="rounded-full! mt-1"
      @click="confirmPayment"
    />
  </div>
</template>
