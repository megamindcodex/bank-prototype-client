import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@/api/http.js'
export const useAccountStore = defineStore('account', () => {
  const accounts = ref([])
  const totalTransactions = ref(0)
  const transactionHistories = ref([])
  const transactionDetails = ref(null)


  async function createAccountRequest() {
    const res = await http.post('/api/user/account', { type: 'CURRENT', currency: 'USD' })
    return res.data
  }


  async function getAccountsRequest() {
    const res = await http.get('/api/user/accounts')
    if (res.data.length === 0) {
      const newAccount = await createAccountRequest()
      accounts.value = [newAccount]
    } else {
      accounts.value = res.data
    }
  }

  async function getTransactionHistoriesRequest(accountId) {
    const res = await http.get(`/api/user/account/${accountId}/transactions`)
    transactionHistories.value = res.data.transactions
    totalTransactions.value = res.data.total
    // console.log(transactionHistories.value)
  }


  async function getTransactionDetailsRequest(transactionId) {
    const res = await http.get(`/api/user/account/transactions/${transactionId}`)
    transactionDetails.value = res.data
    // console.log(res.data)
  }



  async function transferRequest(payload) {
    const res = await http.post('/api/user/transfer', payload)
    return res.data
  }

  return { accounts, transactionHistories, totalTransactions, transactionDetails, getAccountsRequest, getTransactionHistoriesRequest, getTransactionDetailsRequest, createAccountRequest, transferRequest }
})
