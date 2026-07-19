<script setup>
const steps = [
  { number: 1, title: 'Apply online', desc: 'Tell us a bit about yourself. Takes about 5 minutes.' },
  { number: 2, title: 'Verify your identity', desc: 'Upload an ID so we can confirm it\'s really you.' },
  { number: 3, title: 'Fund your account', desc: 'Open with as little as $5 — that\'s your membership share.' },
  { number: 4, title: 'Explore your services', desc: 'Set up savings, checking, or a crypto investment account.' },
  { number: 5, title: 'Get member support', desc: 'A real person, not a call tree, whenever you need help.' },
]
</script>

<template>
  <section class="py-24 px-6">
    <div class="max-w-2xl mx-auto">
      <div class="mb-14">
        <h2 class="text-3xl font-bold">How Membership Works</h2>
        <p class="mt-3 text-base text-muted">
          We've kept it simple — five steps from application to full member.
        </p>
      </div>

      <div class="flex flex-col">
        <div v-for="(step, i) in steps" :key="step.number" class="flex gap-5">
          <div class="flex flex-col items-center">
            <span
              class="w-8 h-8 shrink-0 rounded-full bg-primary text-white text-sm font-semibold flex items-center justify-center"
            >
              {{ step.number }}
            </span>
            <span v-if="i < steps.length - 1" class="w-px flex-1 bg-surface-200 my-1"></span>
          </div>
          <div class="pb-10">
            <h3 class="font-semibold text-base">{{ step.title }}</h3>
            <p class="mt-1 text-sm text-muted">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
