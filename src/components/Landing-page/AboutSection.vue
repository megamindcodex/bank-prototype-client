<script setup>
const stats = [
  { value: '50,000+', label: 'members served' },
  { value: '40+', label: 'years in operation' },
  { value: '$2.1B', label: 'assets under management' },
  { value: '97%', label: 'member satisfaction' },
]
</script>

<template>
  <section id="about" class="py-24 px-6">
    <div class="max-w-5xl mx-auto flex flex-col gap-14">
      <div class="max-w-2xl flex flex-col gap-4">
        <!-- <h2 class="text-3xl font-bold">About Us</h2> -->
        <p class="text-xl font-semibold leading-relaxed text-muted">
          Anik Group Credit Union is a member-owned financial cooperative built around a common bond
          — everyone who joins shares a connection to the Anik Group community. Every account holder
          is a part-owner, and profits are returned to members, not paid out to outside
          shareholders.
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div v-for="stat in stats" :key="stat.label" class="flex flex-col gap-1">
          <span class="text-3xl font-extrabold">{{ stat.value }}</span>
          <span class="text-sm text-muted">{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
