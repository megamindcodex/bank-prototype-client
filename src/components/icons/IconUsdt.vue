<script setup>
defineProps({
  size: { type: Number, default: 16 },
})
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :width="size" :height="size">
    <rect x="4" y="4" width="16" height="4" fill="#ffffff" />
    <rect x="10" y="8" width="4" height="12" fill="#ffffff" />
    <rect x="7" y="9.5" width="10" height="2.5" fill="#ffffff" />
  </svg>
</template>
