<script setup>
import { storeToRefs } from 'pinia'
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'
import { useAccountStore } from '@/stores/accountStore'

const accountStore = useAccountStore()
const { accounts } = storeToRefs(accountStore)

const accountTypeLabels = {
  CHECKING: 'Checking',
  SAVINGS: 'Savings',
  STOCKS: 'Stocks',
  LOAN: 'Loan',
}

function accountLabel(account) {
  return accountTypeLabels[account.accountType] ?? account.accountType
}

function maskedAccountNo(account) {
  return `••••${account.accountNo.slice(-4)}`
}

function formatBalance(account) {
  return (account.balance / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: account.currency,
  })
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
</script>

<template>
  <section id="accounts-overview" class="px-4 pt-4 pb-4">
    <h2 class="text-sm font-bold text-primary mb-2.5">Accounts overview</h2>

    <Accordion class="flex flex-col gap-3">
      <AccordionPanel
        v-for="(account, i) in accounts"
        :key="account.accountNo"
        :value="String(i)"
        class="!border-none bg-white dark:bg-[--p-surface-800] rounded-lg shadow-sm overflow-hidden"
      >
        <AccordionHeader class="!bg-transparent">
          <div class="flex-1 min-w-0 text-left">
            <p class="text-sm font-semibold">{{ accountLabel(account) }}</p>
            <p class="text-xs text-surface-500">{{ maskedAccountNo(account) }}</p>
          </div>
          <span class="text-sm font-bold mr-2" :class="account.balance < 0 ? 'text-red-600' : ''">
            {{ formatBalance(account) }}
          </span>
        </AccordionHeader>
        <AccordionContent>
          <div class="grid grid-cols-2 gap-3 px-4 pb-4 pt-1 text-xs text-surface-500 bg-primary/5">
            <div>
              <strong class="block text-primary text-xs mb-0.5">Account number</strong>
              {{ account.accountNo }}
            </div>
            <div>
              <strong class="block text-primary text-xs mb-0.5">Status</strong>
              {{ account.status }}
            </div>
            <div>
              <strong class="block text-primary text-xs mb-0.5">Opened</strong>
              {{ formatDate(account.createdAt) }}
            </div>
            <div>
              <strong class="block text-primary text-xs mb-0.5">Currency</strong>
              {{ account.currency }}
            </div>
          </div>
        </AccordionContent>
      </AccordionPanel>
    </Accordion>
  </section>
</template>
