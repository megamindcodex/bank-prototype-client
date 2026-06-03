<script setup>
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAccountStore } from '@/stores/accountStore'
import { IconEye, IconEyeSlash, IconCopy } from '@/components/icons'

const accountStore = useAccountStore()
const { accounts } = storeToRefs(accountStore)

const account = computed(() => accounts.value[0] ?? null)

const isBalanceVisible = ref(false)
const isCopied = ref(false)

function toggleBalanceVisibility() {
  isBalanceVisible.value = !isBalanceVisible.value
}

async function copyAccountNumber() {
  await navigator.clipboard.writeText(account.value.accountNumber)
  isCopied.value = true
  setTimeout(() => (isCopied.value = false), 2000)
}
</script>

<template>
  <div class="w-full p-4">
    <div class="flex flex-col gap-6 py-6 px-4 bg-mist-800 border border-mist-600 rounded-xl">
      <!-- row 1: account info + transactions link -->
      <div class="w-full flex justify-between items-start">
        <div class="flex items-center gap-2">
          <span class="text-left text-lg font-medium">Available Balance</span>
          <IconEye
            v-if="!isBalanceVisible"
            :size="20"
            class="cursor-pointer"
            @click="toggleBalanceVisibility"
          />
          <IconEyeSlash v-else :size="20" class="cursor-pointer" @click="toggleBalanceVisibility" />
        </div>
        <RouterLink to="/dashboard/transactions" class="text-(--p-primary-color) text-sm underline">
          Transactions History
        </RouterLink>
      </div>

      <!-- row 2: eye toggle + balance -->
      <div class="flex justify-between items-end">
        <span class="text-[25px] font-bold">
          <template v-if="!isBalanceVisible">${{ account.balance }}.00</template>
          <template v-else>******</template>
        </span>
        <div class="flex flex-col text-right">
          <!-- <span class="text-sm">Account Balance</span> -->
          <div class="relative flex items-center gap-1">
            <Transition name="fade">
              <span
                v-if="isCopied"
                class="absolute -top-7 left-1/2 -translate-x-1/2 text-xs bg-mist-600 text-white px-2 py-1 rounded whitespace-nowrap pointer-events-none"
              >
                Copied!
              </span>
            </Transition>
            <span class="text-md">{{ account.accountNumber }}</span>
            <IconCopy
              :size="23"
              :strokeWidth="1.7"
              :class="isCopied ? 'text-green-500' : 'text-mist-400'"
              class="cursor-pointer transition-colors duration-300"
              @click="copyAccountNumber"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
