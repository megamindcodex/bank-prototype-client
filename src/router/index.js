import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '../views/LandingView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: LandingView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/qa',
      name: 'qa',
      component: () => import('../views/QAView.vue'),
    },
    {
      path: "/contact",
      name: "contact",
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/auth',
      name: 'auth',
      component: () => import('../views/auth/AuthView.vue'),
      children: [
        {
          path: 'login',
          name: 'login',
          component: () => import('../views/auth/LoginView.vue'),
        },
        {
          path: 'signup',
          name: 'signup',
          component: () => import('../views/auth/SignupView.vue'),
        },
        {
          path: 'forgot-password',
          name: 'forgot-password',
          component: () => import('../views/auth/ForgotPasswordView.vue'),
        },
        {
          path: 'reset-password',
          name: 'reset-password',
          component: () => import('../views/auth/ResetPasswordView.vue'),
        },
      ],
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      meta: { requiresAuth: true },
      component: () => import('../views/dashboard/DashboardView.vue'),
      children: [
        {
          path: '',
          name: 'dashboard-home',
          component: () => import('../views/dashboard/DashboardHomeView.vue'),
        },
        {
          path: 'account/:accountNumber',
          name: 'account-detail',
          component: () => import('../views/dashboard/AccountDetailView.vue'),
        },
        {
          path: 'transactions',
          name: 'transactions',
          component: () => import('../views/dashboard/TransactionView.vue'),
        },
        {
          path: "transactions/:transactionId",
          name: "transaction-detail",
          component: () => import('../views/dashboard/TransactionDetailsView.vue'),
        },
        {
          path: 'transfer',
          name: 'transfer',
          component: () => import('../views/dashboard/TransferView.vue'),
        },
        {
          path: 'deposit',
          name: 'deposit',
          component: () => import('../views/dashboard/DepositView.vue'),
        },
        {
          path: 'deposit/fiat',
          name: 'fiat-deposit',
          component: () => import('../views/dashboard/FiatDepositView.vue'),
        },
        {
          path: 'deposit/crypto',
          name: 'crypto-deposit',
          component: () => import('../views/dashboard/CryptoDepositView.vue'),
        },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('../views/dashboard/ProfileView.vue'),
        },
      ],
    },
  ],
})

export default router
