<script setup>
import DashboardBreadcrumb from '@/components/DashboardBreadcrumb.vue'
import BottomNav from '@/components/dashboard/BottomNav.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen bg-surface-50">
    <!-- <DashboardBreadcrumb /> -->
    <div class="w-full flex justify-center">
      <RouterView />
    </div>
    <BottomNav />
  </div>
</template>
