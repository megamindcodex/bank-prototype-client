<script setup>
defineProps({
  size: { type: Number, default: 16 },
})
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :width="size" :height="size">
    <circle cx="12" cy="12" r="9" fill="none" stroke="#ffffff" stroke-width="1.6" />
    <text x="12" y="16.5" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif">$</text>
  </svg>
</template>
