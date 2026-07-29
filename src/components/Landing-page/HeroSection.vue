<script setup>
import { RouterLink } from 'vue-router'

const bars = [40, 65, 50, 90, 70, 55, 80, 60]
</script>

<template>
  <section
    class="relative px-6 pt-16 pb-20 bg-gradient-to-b from-primary/15 to-transparent hero-section"
  >
    <div
      class="absolute inset-0 bg-gradient-to-t from-transparent via-[#000000]/50 to-[#000000]/50 pointer-events-none"
    ></div>
    <div class="relative max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div class="flex flex-col gap-6">
        <h1 class="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-[#ffffff]">
          Banking that works for you, not shareholders
        </h1>
        <p class="text-lg font-semibold leading-relaxed text-[#ffffff]/80">
          Savings, checking, and crypto investment accounts — owned and governed by the members of
          Anik Group.
        </p>
        <RouterLink to="/auth/register" class="w-fit">
          <Button label="Become a Member" size="large" rounded />
        </RouterLink>
      </div>

      <!-- <div class="hidden md:flex items-end justify-center gap-2 h-56">
        <div
          v-for="(height, i) in bars"
          :key="i"
          class="w-8 rounded-t-md"
          :class="i % 2 === 0 ? 'bg-primary' : 'bg-primary/40'"
          :style="{ height: `${height}%` }"
        ></div>
      </div> -->
    </div>
  </section>
</template>


<style scoped>
.hero-section {
  background-image: url('@/assets/images/hero-bg.jpg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
</style>
