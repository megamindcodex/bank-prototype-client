<script setup>
defineProps({
  size: { type: Number, default: 14 },
  fill: { type: String, default: 'none' },
  color: { type: String, default: 'red' },
  stroke: { type: String, default: 'red' },
  strokeWidth: { type: Number, default: 2 },
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="fill"
    xmlns="http://www.w3.org/2000/svg"
    :color="color"
  >
    <path
      d="M12 7V13"
      :stroke="stroke"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      stroke-linejoin="round"
    ></path>
    <path
      d="M12 17.01L12.01 16.9989"
      :stroke="stroke"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      stroke-linejoin="round"
    ></path>
    <path
      d="M3 20.4V3.6C3 3.26863 3.26863 3 3.6 3H20.4C20.7314 3 21 3.26863 21 3.6V20.4C21 20.7314 20.7314 21 20.4 21H3.6C3.26863 21 3 20.7314 3 20.4Z"
      :stroke="stroke"
      :stroke-width="strokeWidth"
    ></path>
  </svg>
</template>