<script setup>
import Skeleton from 'primevue/skeleton'
</script>
<template>
  <div class="w-full flex flex-col gap-3 p-2">
    <Skeleton v-for="n in 5" :key="n" width="100%" height="84px" class="mb-3 rounded-xl" />
  </div>
</template>


