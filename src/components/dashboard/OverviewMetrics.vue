<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAccountStore } from '@/stores/accountStore'
import { IconWallet, IconArrowDownRight, IconArrowUpLeft, IconPercentage } from '@/components/icons'
import MetricCard from './MetricCard.vue'

const accountStore = useAccountStore()
const { portfolioSummary } = storeToRefs(accountStore)

function formatAmount(minorUnits) {
  return (minorUnits / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

const formattedTotalBalance = computed(() =>
  portfolioSummary.value ? formatAmount(portfolioSummary.value.totalBalance) : '—'
)
const formattedMoneyIn = computed(() =>
  portfolioSummary.value ? formatAmount(portfolioSummary.value.moneyIn) : '—'
)
const formattedMoneyOut = computed(() =>
  portfolioSummary.value ? formatAmount(portfolioSummary.value.moneyOut) : '—'
)

// TODO: replace with real figures once the backend exposes interest analytics
const interestMetric = {
  label: 'Total interest earned',
  icon: IconPercentage,
  amount: '$0.00',
  fullWidth: true,
}
</script>

<template>
  <div class="grid grid-cols-2 gap-3">
    <MetricCard
      label="Total balance"
      :icon="IconWallet"
      :amount="formattedTotalBalance"
      variant="balance"
      full-width
    />
    <MetricCard label="Total money in" :icon="IconArrowDownRight" :amount="formattedMoneyIn" />
    <MetricCard label="Total money out" :icon="IconArrowUpLeft" :amount="formattedMoneyOut" />
    <MetricCard v-bind="interestMetric" />
  </div>
</template>
