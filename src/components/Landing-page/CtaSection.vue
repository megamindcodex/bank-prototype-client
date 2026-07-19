<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="py-28 px-6 text-center bg-slate-900 text-white">
    <div class="max-w-2xl mx-auto flex flex-col items-center gap-6">
      <h2 class="text-4xl font-extrabold leading-tight">Ready to become a member?</h2>
      <p class="text-base leading-relaxed text-slate-300">
        Join Anik Group and start banking with people who have your interests in mind — because
        they're members too.
      </p>
      <RouterLink to="/auth/register">
        <Button label="Become a Member" size="large" rounded />
      </RouterLink>
    </div>
  </section>
</template>
