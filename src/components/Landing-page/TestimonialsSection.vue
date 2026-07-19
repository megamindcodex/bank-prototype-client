<script setup>
const testimonials = [
  {
    initials: 'EM',
    name: 'Elena Marsh',
    since: 'Member since 2019',
    quote:
      'Switching from a big bank was the best financial decision I\'ve made. My savings actually earn something, and I can call a real person who knows my name.',
  },
  {
    initials: 'DC',
    name: 'Devon Cole',
    since: 'Member since 2021',
    quote:
      'The crypto investment account let me consolidate everything in one place instead of juggling three different apps. Fees are clear up front, no surprises.',
  },
  {
    initials: 'PN',
    name: 'Priya Nandan',
    since: 'Member since 2016',
    quote:
      'Being an actual member-owner changes how I think about my bank. When Anik Group does well, I see it reflected back — not some shareholder I\'ll never meet.',
  },
  {
    initials: 'MW',
    name: 'Marcus Webb',
    since: 'Member since 2023',
    quote:
      'Applying took less time than ordering lunch. I had my checking account funded and a debit card in my wallet within the week.',
  },
]
</script>

<template>
  <section id="reviews" class="py-24 px-6 bg-surface-50">
    <div class="max-w-5xl mx-auto">
      <div class="mb-14">
        <h2 class="text-3xl font-bold">What Our Members Say</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card v-for="t in testimonials" :key="t.name">
          <template #content>
            <div class="flex flex-col gap-6">
              <p class="text-sm leading-relaxed">{{ t.quote }}</p>
              <div class="flex items-center gap-3">
                <Avatar :label="t.initials" shape="circle" style="background-color: var(--color-primary); color: white" />
                <div class="flex flex-col">
                  <span class="text-sm font-semibold">{{ t.name }}</span>
                  <span class="text-xs text-muted">{{ t.since }}</span>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </section>
</template>
