<script setup>
defineProps({
  size: { type: Number, default: 16 },
})
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :width="size" :height="size">
    <rect x="10.5" y="1.5" width="5" height="5" transform="rotate(45 13 4)" fill="#ffffff" />
    <rect x="1.5" y="10.5" width="5" height="5" transform="rotate(45 4 13)" fill="#ffffff" />
    <rect x="19.5" y="10.5" width="5" height="5" transform="rotate(45 22 13)" fill="#ffffff" />
    <rect x="10.5" y="19.5" width="5" height="5" transform="rotate(45 13 22)" fill="#ffffff" />
    <rect x="10.5" y="10.5" width="5" height="5" transform="rotate(45 13 13)" fill="#ffffff" />
  </svg>
</template>
