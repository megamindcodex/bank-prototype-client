<script setup>
defineProps({
  size: { type: Number, default: 16 },
})
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :width="size" :height="size">
    <polygon points="12,2 12,14 19,10" fill="#ffffff" />
    <polygon points="12,2 12,14 5,10" fill="#ffffff" opacity="0.65" />
    <polygon points="12,16 12,22 19,12" fill="#ffffff" />
    <polygon points="12,16 12,22 5,12" fill="#ffffff" opacity="0.65" />
  </svg>
</template>
