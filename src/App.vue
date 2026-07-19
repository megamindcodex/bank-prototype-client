<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { IconMenu, IconSignup } from '@/components/icons'
import { useTheme } from '@/composables/useTheme'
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

useTheme()

const menu = ref(null)
const menuItems = computed(() => [
  ...(isAuthenticated.value ? [{ label: 'Dashboard', route: '/dashboard', name: 'dashboard-home' }] : []),
  { label: 'About Us', route: '/about', name: 'about' },
  { label: 'Services', route: '/#services', name: 'services' },
  { label: 'Member Reviews', route: '/#reviews', name: 'reviews' },
  { label: 'Contact', route: '/contact', name: 'contact' },
  { label: 'Profile', route: '/dashboard/profile', name: 'profile', mobileOnly: true },
])

const desktopNavItems = computed(() => menuItems.value.filter((item) => !item.mobileOnly))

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
        <RouterLink to="/" class="flex items-center gap-2">
          <span class="w-7 h-7 rounded-md bg-primary text-white text-sm font-bold flex items-center justify-center">A</span>
          <span class="font-semibold">Anik Group CU</span>
        </RouterLink>
      </template>
      <template #center>
        <div class="hidden md:flex gap-6">
          <RouterLink
            v-for="item in desktopNavItems"
            :key="item.route"
            :to="item.route"
            class="text-sm font-medium hover:text-primary transition-colors"
            :class="{ 'text-primary': isActiveItem(item) }"
          >
            {{ item.label }}
          </RouterLink>
        </div>
      </template>
      <template #end>
        <button class="md:hidden p-2 rounded hover:bg-surface-100" @click="toggle">
          <IconMenu :size="30" />
        </button>

        <!-- desktop: sign-in or avatar depending on session -->
        <div class="hidden md:flex items-center gap-4">
          <template v-if="!isAuthenticated || !userData">
            <RouterLink to="/auth/login" class="text-sm font-medium text-primary hover:underline">
              Log In
            </RouterLink>
            <RouterLink
              to="/auth/register"
              class="bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-full flex items-center gap-2 transition-colors"
            >
              <span>Become a Member</span>
              <IconSignup :size="18" />
            </RouterLink>
          </template>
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
              <IconSignup :size="18" />
              <span>Log In</span>
            </RouterLink>

            <router-link v-else-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
              <a
                v-ripple
                :href="href"
                v-bind="props.action"
                :class="{
                  'border-t border-surface-200': item.label === 'Profile',
                  '!text-primary': isActiveItem(item),
                }"
                @click="navigate"
              >
                <Avatar
                  v-if="item.label === 'Profile'"
                  :label="userData?.fullName?.charAt(0).toUpperCase()"
                  style="background-color: #dee9fc; color: #1a2551"
                  shape="circle"
                  size="small"
                />
                <span>{{
                  item.label === 'Profile' ? userData?.fullName?.split(' ')[0] : item.label
                }}</span>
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
