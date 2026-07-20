<script setup>
import { useRouter } from 'vue-router'
import { IconChevronLeft } from '@/components/icons'

const router = useRouter()

const options = [
  {
    title: 'Deposit via Fiat',
    desc: 'Fund your account using a bank card or bank transfer.',
    icon: 'pi-credit-card',
    to: '/dashboard/deposit/fiat',
  },
  {
    title: 'Deposit via Crypto',
    desc: 'Send crypto and have it converted into your account balance.',
    icon: 'pi-bitcoin',
    to: '/dashboard/deposit/crypto',
  },
]
</script>

<template>
  <main class="w-full max-w-xl mx-auto min-h-screen pb-24 md:pb-8">
    <div class="flex items-center gap-3 px-4 pt-4 pb-2">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
        aria-label="Go back"
        @click="router.back()"
      >
        <IconChevronLeft :size="18" />
      </button>
      <h1 class="text-base font-bold text-primary">Deposit</h1>
    </div>

    <div class="px-4 pt-2 flex flex-col gap-3">
      <p class="text-sm text-surface-500 mb-1">Choose how you'd like to add funds to your account.</p>

      <button
        v-for="option in options"
        :key="option.to"
        type="button"
        class="flex items-center gap-3.5 text-left bg-white dark:bg-[--p-surface-800] border border-surface-200 rounded-2xl shadow-sm p-4 hover:border-primary/40 transition-colors"
        @click="router.push(option.to)"
      >
        <span class="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
          <i class="pi" :class="option.icon"></i>
        </span>
        <span class="flex-1 min-w-0">
          <p class="text-[15px] font-semibold text-primary">{{ option.title }}</p>
          <p class="text-sm text-surface-500 mt-0.5">{{ option.desc }}</p>
        </span>
        <i class="pi pi-chevron-right text-surface-400"></i>
      </button>
    </div>
  </main>
</template>
