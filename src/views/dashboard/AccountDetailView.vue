<script setup>
import { computed, ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'
import Dialog from 'primevue/dialog'
import Message from 'primevue/message'
import {
  IconChevronLeft,
  IconSend,
  IconPlus,
  IconArrowUpLeft,
  IconRefresh,
} from '@/components/icons'
import AccountSummaryCard from '@/components/account-detail/AccountSummaryCard.vue'
import AccountTransactionsList from '@/components/account-detail/AccountTransactionsList.vue'
import { useAccountStore } from '@/stores/accountStore'
import { useUserStore } from '@/stores/userStore'
import { useErrorHandler } from '@/composables/useErrorHandler'

const route = useRoute()
const router = useRouter()
const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { getAccountsRequest, getTransactionHistoriesRequest } = accountStore
const { accounts, transactionHistories } = storeToRefs(accountStore)
const { userData } = storeToRefs(useUserStore())

const transferLimitMessage = computed(() => {
  const user = userData.value
  if (!user) return ''

  if (user.weeklyRemainingLimit === 0) {
    const resetAt = user.weeklyLimitResetAt
    return `You've reached your weekly transfer limit.${resetAt ? ` It resets ${new Date(resetAt).toLocaleString()}.` : ''}`
  }

  if (user.dailyRemainingLimit === 0) {
    const resetAt = user.dailyLimitResetAt
    return `You've reached your daily transfer limit.${resetAt ? ` It resets ${new Date(resetAt).toLocaleString()}.` : ''}`
  }

  return ''
})

const accountTypeLabels = {
  CHECKING: 'Checking',
  SAVINGS: 'Savings',
  STOCKS: 'Stocks',
  LOAN: 'Loan',
}

function accountLabel(account) {
  return accountTypeLabels[account.accountType] ?? account.accountType
}

const isLoading = ref(true)
const isReloading = ref(false)
const isLoanDialogVisible = ref(false)
const isLoanCheckLoading = ref(false)
const activeAccountNo = ref(route.params.accountNumber ?? null)

function openLoanDialog() {
  isLoanDialogVisible.value = true
  isLoanCheckLoading.value = true
  setTimeout(() => {
    isLoanCheckLoading.value = false
  }, 8000)
}

const activeAccount = computed(
  () =>
    accounts.value.find((account) => account.accountNo === activeAccountNo.value) ??
    accounts.value[0] ??
    null
)

const activeAccountTransactions = computed(() =>
  transactionHistories.value.filter((trx) => trx.accountId === activeAccount.value?._id)
)

function selectAccount(accountNo) {
  activeAccountNo.value = accountNo
}

async function handleReload() {
  isReloading.value = true
  try {
    await getTransactionHistoriesRequest({ limit: 10 })
  } catch (err) {
    handleError(err)
  } finally {
    isReloading.value = false
  }
}

onMounted(async () => {
  try {
    if (!accounts.value.length) {
      await getAccountsRequest()
    }
    activeAccountNo.value = activeAccount.value?.accountNo ?? null
    await getTransactionHistoriesRequest({ limit: 50 })
  } catch (err) {
    handleError(err)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <main class="w-full max-w-xl mx-auto min-h-screen pb-24 md:pb-8">
    <div class="flex items-center justify-between px-4 pt-4 pb-2">
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0"
          aria-label="Go back"
          @click="router.back()"
        >
          <IconChevronLeft :size="18" />
        </button>
        <h1 v-if="activeAccount" class="text-base font-bold text-primary truncate">
          {{ accountLabel(activeAccount) }} Account
        </h1>
      </div>

      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white dark:bg-[--p-surface-800] border border-surface-200 flex items-center justify-center text-primary shrink-0 disabled:opacity-50"
        aria-label="Reload transactions"
        :disabled="isReloading"
        @click="handleReload"
      >
        <IconRefresh :size="16" :class="{ 'animate-spin': isReloading }" />
      </button>
    </div>

    <Message
      v-if="transferLimitMessage"
      severity="warn"
      :closable="false"
      class="mx-4 mb-2 !rounded-none [--p-message-warn-background:#fff7ed] [--p-message-warn-border-color:#fed7aa] [--p-message-warn-color:#c2410c] dark:[--p-message-warn-background:rgba(249,115,22,0.16)] dark:[--p-message-warn-border-color:rgba(194,65,12,0.4)] dark:[--p-message-warn-color:#fb923c]"
    >
      <span class="text-sm">{{ transferLimitMessage }}</span>
    </Message>

    <div v-if="isLoading" class="flex justify-center py-12">
      <ProgressSpinner />
    </div>

    <Tabs v-else-if="activeAccount" :value="activeAccountNo" @update:value="selectAccount">
      <TabList>
        <Tab v-for="account in accounts" :key="account.accountNo" :value="account.accountNo">
          {{ accountLabel(account) }}
        </Tab>
      </TabList>

      <TabPanels class="!p-0 !bg-transparent">
        <TabPanel
          v-for="account in accounts"
          :key="account.accountNo"
          :value="account.accountNo"
          class="!p-0"
        >
          <AccountSummaryCard :account="account" />

          <div class="flex gap-3 px-4 pt-4">
            <Button
              v-if="account.accountType === 'LOAN'"
              label="Apply Loan"
              class="flex-1 rounded-none!"
              size="large"
              @click="openLoanDialog"
            >
              <template #icon>
                <IconPlus :size="16" />
              </template>
            </Button>

            <template v-else>
              <Button
                v-if="account.accountType === 'CHECKING'"
                label="Transfer"
                class="flex-1 rounded-none!"
                size="large"
                @click="router.push('/dashboard/transfer')"
              >
                <template #icon>
                  <IconSend :size="16" />
                </template>
              </Button>

              <Button
                v-else
                label="Withdraw"
                class="flex-1 rounded-none!"
                size="large"
                @click="router.push(`/dashboard/withdraw/${account.accountNo}`)"
              >
                <template #icon>
                  <IconArrowUpLeft :size="16" />
                </template>
              </Button>

              <Button
                v-if="account.accountType === 'CHECKING'"
                label="Fund"
                outlined
                class="flex-1 rounded-none!"
                size="large"
                @click="router.push('/dashboard/deposit')"
              >
                <template #icon>
                  <IconPlus :size="16" />
                </template>
              </Button>

              <Button
                v-else
                label="Deposit"
                outlined
                class="flex-1 rounded-none!"
                size="large"
                @click="router.push(`/dashboard/deposit/internal/${account.accountNo}`)"
              >
                <template #icon>
                  <IconPlus :size="16" />
                </template>
              </Button>
            </template>
          </div>

          <AccountTransactionsList :transactions="activeAccountTransactions" />
        </TabPanel>
      </TabPanels>
    </Tabs>

    <Dialog
      v-model:visible="isLoanDialogVisible"
      modal
      header="Apply for a loan"
      :style="{ width: '22rem' }"
    >
      <p class="text-sm text-surface-600">
        Not eligible for any loan at the moment. Check again later.
      </p>
    </Dialog>
  </main>
</template>
