<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="py-28 px-6 text-center" style="background-color: var(--p-surface-50)">
    <div class="max-w-2xl mx-auto flex flex-col items-center gap-6">
      <h2 class="text-4xl font-extrabold leading-tight">
        Start banking smarter<br />today with AzaBank
      </h2>
      <p class="text-base leading-relaxed" style="color: var(--p-text-muted-color)">
        Join thousands of users who trust AzaBank for their everyday financial needs. It's free to get started.
      </p>
      <RouterLink to="/auth/signup">
        <Button label="Open a Free Account" size="large" icon="pi pi-arrow-right" icon-pos="right" />
      </RouterLink>
    </div>
  </section>
</template>
