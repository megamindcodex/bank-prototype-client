import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '../views/LandingView.vue'
import { useAuthStore } from '@/stores/authStore.js'
import { useUserStore } from '@/stores/userStore.js'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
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
          path: 'register',
          name: 'register',
          component: () => import('../views/auth/RegistrationView.vue'),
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
      path: '/admin',
      name: 'admin',
      meta: { requiresAuth: true, role: 'ADMIN' },
      component: () => import('../views/admin/AdminView.vue'),
      children: [
        {
          path: '',
          name: 'admin-home',
          component: () => import('../views/admin/AdminHomeView.vue'),
        },
        {
          path: 'users/:userId',
          name: 'admin-user-detail',
          component: () => import('../views/admin/AdminUserDetailView.vue'),
        },
      ],
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      meta: { requiresAuth: true, role: 'USER' },
      component: () => import('../views/dashboard/DashboardView.vue'),
      children: [
        {
          path: '',
          name: 'dashboard-home',
          component: () => import('../views/dashboard/DashboardHomeView.vue'),
        },
        {
          path: 'account/:accountNumber?',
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
          path: 'withdraw/:accountNumber',
          name: 'withdraw',
          component: () => import('../views/dashboard/WithdrawView.vue'),
        },
        {
          path: 'deposit/internal/:accountNumber',
          name: 'internal-deposit',
          component: () => import('../views/dashboard/DepositInternalView.vue'),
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
          path: 'loan',
          name: 'loan',
          component: () => import('../views/dashboard/LoanView.vue'),
        },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('../views/dashboard/ProfileView.vue'),
        },
        {
          path: 'verify',
          name: 'verify-account',
          component: () => import('../views/dashboard/VerifyAccountView.vue'),
        },
        {
          path: 'notifications',
          name: 'notifications',
          component: () => import('../views/dashboard/NotificationView.vue'),
        },
      ],
    },
  ],
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth) return true

  const authStore = useAuthStore()
  const userStore = useUserStore()

  if (!userStore.userData) {
    try {
      if (!authStore.isAuthenticated) await authStore.refreshTokenRequest()
      await userStore.getUserDataRequest()
    } catch {
      return { path: '/auth/login' }
    }
  }

  const role = userStore.userData?.role
  if (to.meta.role === 'ADMIN' && role !== 'ADMIN') return { path: '/dashboard' }
  if (to.meta.role === 'USER' && role === 'ADMIN') return { path: '/admin' }

  return true
})

export default router
