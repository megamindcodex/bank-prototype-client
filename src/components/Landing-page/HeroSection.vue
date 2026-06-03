<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="relative overflow-hidden py-28 px-6 text-center">
    <div
      class="absolute inset-0 -z-10"
      style="background: radial-gradient(ellipse at 50% -10%, color-mix(in srgb, var(--p-primary-color) 20%, transparent) 0%, transparent 65%)"
    ></div>

    <div class="max-w-3xl mx-auto flex flex-col items-center gap-7">
      <span
        class="text-sm font-medium px-4 py-1.5 rounded-full border"
        style="border-color: var(--p-primary-color); color: var(--p-primary-color)"
      >
        Modern Banking · Built for Everyone
      </span>

      <h1 class="text-5xl font-extrabold leading-tight tracking-tight">
        Take Control of Your<br />
        <span style="color: var(--p-primary-color)">Financial Future</span>
      </h1>

      <p class="text-lg max-w-xl leading-relaxed" style="color: var(--p-text-muted-color)">
        Send money instantly, deposit with ease, and manage all your finances from one powerful and secure platform.
      </p>

      <div class="flex flex-wrap justify-center gap-4 mt-2">
        <RouterLink to="/auth/signup">
          <Button label="Open a Free Account" size="large" />
        </RouterLink>
        <RouterLink to="/qa">
          <Button label="Learn More" size="large" severity="secondary" outlined />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
