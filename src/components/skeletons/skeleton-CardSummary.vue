<script setup>
import Skeleton from 'primevue/skeleton'
import Button from 'primevue/button'
</script>


<template>
  <Button label="send" />
  <div class="flex flex-col gap-3 p-4 rounded-xl w-64">
    <Skeleton width="40%" height="5rem" class="bg-blue" />
    <Skeleton width="60%" height="5rem" />
    <Skeleton width="80%" height="5rem" />
  </div>

  <Skeleton width="40%" height="1rem" />
</template>
