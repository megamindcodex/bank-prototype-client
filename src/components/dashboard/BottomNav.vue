<script setup>
import { useRoute } from 'vue-router'
import { IconHouse, IconUserCircle, IconWallet, IconCoins } from '@/components/icons'

const route = useRoute()
</script>

<template>
  <nav
    class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-[--p-surface-800] border-t border-surface-200 flex items-center justify-around py-1.5"
    style="padding-bottom: calc(0.375rem + env(safe-area-inset-bottom))"
  >
    <RouterLink
      to="/dashboard"
      class="flex flex-col items-center gap-0.5 px-3 py-1.5 text-surface-500"
      :class="{ '!text-primary': route.name === 'dashboard-home' }"
    >
      <IconHouse :size="20" />
      <span class="text-[11px] font-semibold">Home</span>
    </RouterLink>

    <RouterLink
      to="/dashboard/account"
      class="flex flex-col items-center gap-0.5 px-3 py-1.5 text-surface-500"
      :class="{ '!text-primary': route.name === 'account-detail' }"
    >
      <IconWallet :size="20" />
      <span class="text-[11px] font-semibold">Accounts</span>
    </RouterLink>

    <RouterLink
      to="/dashboard/loan"
      class="flex flex-col items-center gap-0.5 px-3 py-1.5 text-surface-500"
      :class="{ '!text-primary': route.name === 'loan' }"
    >
      <IconCoins :size="20" />
      <span class="text-[11px] font-semibold">Loan</span>
    </RouterLink>

    <RouterLink
      to="/dashboard/profile"
      class="flex flex-col items-center gap-0.5 px-3 py-1.5 text-surface-500"
      :class="{ '!text-primary': route.name === 'profile' }"
    >
      <IconUserCircle :size="20" />
      <span class="text-[11px] font-semibold">Profile</span>
    </RouterLink>
  </nav>
</template>
