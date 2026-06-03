<script setup>
const steps = [
  {
    number: '01',
    title: 'Create your account',
    desc: 'Sign up in minutes with just your email. No paperwork, no lengthy verification.',
  },
  {
    number: '02',
    title: 'Fund your wallet',
    desc: 'Deposit funds via bank transfer or cryptocurrency to get started instantly.',
  },
  {
    number: '03',
    title: 'Start transacting',
    desc: 'Send, receive, and manage your money with complete visibility and control.',
  },
]
</script>

<template>
  <section class="py-24 px-6" style="background-color: var(--p-surface-50)">
    <div class="max-w-5xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold">How it works</h2>
        <p class="mt-3 text-base" style="color: var(--p-text-muted-color)">
          Get up and running in three simple steps.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div
          v-for="step in steps"
          :key="step.number"
          class="flex flex-col items-center text-center gap-4"
        >
          <span class="text-6xl font-black" style="color: var(--p-primary-color)">
            {{ step.number }}
          </span>
          <h3 class="text-lg font-semibold">{{ step.title }}</h3>
          <p class="text-sm leading-relaxed" style="color: var(--p-text-muted-color)">
            {{ step.desc }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
