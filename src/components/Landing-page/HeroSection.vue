<script setup>
import { RouterLink } from 'vue-router'

const bars = [40, 65, 50, 90, 70, 55, 80, 60]
</script>

<template>
  <section class="px-6 pt-16 pb-20 bg-gradient-to-b from-primary/15 to-transparent">
    <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div class="flex flex-col gap-6">
        <h1 class="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
          Banking that works for you, not shareholders
        </h1>
        <p class="text-base leading-relaxed text-muted">
          Savings, checking, and crypto investment accounts — owned and governed by the members
          of Anik Group.
        </p>
        <RouterLink to="/auth/register" class="w-fit">
          <Button label="Become a Member" size="large" rounded />
        </RouterLink>
      </div>

      <div class="hidden md:flex items-end justify-center gap-2 h-56">
        <div
          v-for="(height, i) in bars"
          :key="i"
          class="w-8 rounded-t-md"
          :class="i % 2 === 0 ? 'bg-primary' : 'bg-primary/40'"
          :style="{ height: `${height}%` }"
        ></div>
      </div>
    </div>
  </section>
</template>
