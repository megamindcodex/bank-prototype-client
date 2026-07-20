import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@/api/http.js'
import { generateIdempotencyKey } from '@/utils/idempotency.js'
export const useAccountStore = defineStore('account', () => {
  const accounts = ref([])
  const totalTransactions = ref(0)
  const transactionHistories = ref([])
  const transactionDetails = ref(null)
  const accountSummaries = ref({})
  const portfolioSummary = ref(null)


  async function getAccountsRequest() {
    const res = await http.get('/accounts/')
    accounts.value = res.data
  }

  async function getTransactionHistoriesRequest({ page = 1, limit = 20 } = {}) {
    const res = await http.get('/ledgers/', { params: { page, limit } })
    transactionHistories.value = res.data.entries
    totalTransactions.value = res.data.total
  }


  async function getTransactionDetailsRequest(entryId) {
    const res = await http.get(`/ledgers/${entryId}`)
    transactionDetails.value = res.data
  }

  async function getAccountSummaryRequest(accountNo, { from, to } = {}) {
    const res = await http.get(`/ledgers/${accountNo}/summary`, { params: { from, to } })
    accountSummaries.value[accountNo] = res.data
  }

  async function getPortfolioSummaryRequest({ from, to } = {}) {
    const res = await http.get('/ledgers/summary', { params: { from, to } })
    portfolioSummary.value = res.data
  }

  async function reloadDashboardRequest() {
    await getAccountsRequest()
    await getTransactionHistoriesRequest({ limit: 10 })
    await getPortfolioSummaryRequest()
  }



  function checkSufficientBalance(accountNo, amount) {
    const account = accounts.value.find((acc) => acc.accountNo === accountNo)
    if (!account) return null

    const availableBalance = account.balance / 100
    if (amount > availableBalance) {
      const formattedBalance = availableBalance.toLocaleString('en-US', {
        style: 'currency',
        currency: account.currency,
      })
      return `Insufficient balance. Your available balance is ${formattedBalance}.`
    }

    return null
  }

  async function getAccountNameRequest(accountNo) {
    const res = await http.get(`/accounts/${accountNo}/name`)
    return res.data
  }

  async function transferRequest(payload) {
    const res = await http.post('/accounts/transfer', payload, {
      headers: { 'Idempotency-Key': generateIdempotencyKey() },
    })
    return res.data
  }

  async function withdrawRequest(payload) {
    const res = await http.post('/accounts/withdraw', payload, {
      headers: { 'Idempotency-Key': generateIdempotencyKey() },
    })
    return res.data
  }

  function $reset() {
    accounts.value = []
    totalTransactions.value = 0
    transactionHistories.value = []
    transactionDetails.value = null
    accountSummaries.value = {}
    portfolioSummary.value = null
  }

  return { accounts, transactionHistories, totalTransactions, transactionDetails, accountSummaries, portfolioSummary, getAccountsRequest, getTransactionHistoriesRequest, getTransactionDetailsRequest, getAccountSummaryRequest, getPortfolioSummaryRequest, reloadDashboardRequest, getAccountNameRequest, checkSufficientBalance, transferRequest, withdrawRequest, $reset }
})
