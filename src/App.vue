<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { MenuIcon, SignupIcon } from '@/components/icons'
import { useUserStore } from './stores/userStore'
import { useAuthStore } from './stores/authStore'
import { storeToRefs } from 'pinia'
import { useToast } from 'primevue/usetoast'
import { setToastInstance } from '@/utils/toastService.js'

const toastInstance = useToast()

const authStore = useAuthStore()
const { refreshTokenRequest } = authStore
const { isAuthenticated } = storeToRefs(authStore)

const userStore = useUserStore()
const { getUserDataRequest } = userStore
const { userData } = storeToRefs(userStore)

const route = useRoute()

const menu = ref(null)
const menuItems = ref([
  { label: 'Dashboard', route: '/dashboard', name: 'dashboard-home' },
  { label: 'Q&A', route: '/qa', name: 'qa' },
  { label: 'Contact', route: '/contact', name: 'contact' },
  { label: 'Profile', route: '/dashboard/profile', name: 'profile', mobileOnly: true },
])

const desktopNavItems = computed(() => menuItems.value.filter(item => !item.mobileOnly))

function toggle(event) {
  menu.value.toggle(event)
}

function isActiveItem(item) {
  return route.name === item.name
}

onMounted(async () => {
  setToastInstance(toastInstance)
  try {
    await refreshTokenRequest()
    await getUserDataRequest()
  } catch {
    // no valid session — isAuthenticated stays false, userData stays null
  }
})
</script>

<template>
  <div>
    <Toolbar style="border: none; border-radius: 0">
      <template #start>
        <RouterLink to="/">
          <span>Bank Logo</span>
        </RouterLink>
      </template>
      <template #center>
        <div class="hidden md:flex gap-6">
          <RouterLink
            v-for="item in desktopNavItems"
            :key="item.route"
            :to="item.route"
            class="text-sm font-medium hover:text-primary transition-colors"
            :class="{ 'text-[var(--p-primary-color)]': isActiveItem(item) }"
          >
            {{ item.label }}
          </RouterLink>
        </div>
      </template>
      <template #end>
        <button class="md:hidden p-2 rounded hover:bg-surface-100" @click="toggle">
          <MenuIcon :size="30" />
        </button>

        <!-- desktop: sign-in or avatar depending on session -->
        <div class="hidden md:flex p-4 items-center justify-center">
          <RouterLink
            v-if="!isAuthenticated || !userData"
            to="/auth/login"
            class="bg-red p-3 flex items-center justify-center gap-2 text-green-500 rounded"
          >
            <span class="text-md">Sign in</span>
            <SignupIcon :size="20" class="ml-2" />
          </RouterLink>
          <RouterLink v-else to="/dashboard/profile">
            <Avatar
              :label="userData?.firstName?.charAt(0).toUpperCase()"
              style="background-color: #dee9fc; color: #1a2551"
              shape="circle"
            />
          </RouterLink>
        </div>

        <!-- Menu. This component is meant to be displayed on mobile devices -->
        <Menu ref="menu" :model="menuItems" popup>
          <template #item="{ item, props }">
            <!-- swap Profile item for Login when not authenticated -->
            <RouterLink
              v-if="item.label === 'Profile' && !isAuthenticated"
              to="/auth/login"
              v-bind="props.action"
              class="border-t border-surface-200 flex items-center gap-2"
            >
              <SignupIcon :size="18" />
              <span>Sign in</span>
            </RouterLink>

            <router-link v-else-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
              <a
                v-ripple
                :href="href"
                v-bind="props.action"
                :class="{
                  'border-t border-surface-200': item.label === 'Profile',
                  '![color:var(--p-primary-color)]': isActiveItem(item),
                }"
                @click="navigate"
              >
                <Avatar
                  v-if="item.label === 'Profile'"
                  :label="userData?.firstName?.charAt(0).toUpperCase()"
                  style="background-color: #dee9fc; color: #1a2551"
                  shape="circle"
                  size="small"
                />
                <span>{{ item.label === 'Profile' ? userData?.profile?.firstName : item.label }}</span>
              </a>
            </router-link>
          </template>
        </Menu>
        <!-- ############################# -->
      </template>
    </Toolbar>
    <Toast position="top-center" />
    <RouterView />
  </div>
</template>
