<script setup>
const services = [
  {
    title: 'Savings Account',
    desc: 'Competitive APY, no minimum balance',
    banner: 'bg-gradient-to-br from-primary/60 to-primary',
    imgUrl: '@/assets/images/savings-img.jpg',
  },
  {
    title: 'Checking Account',
    desc: 'No monthly fees, free debit card',
    banner: 'bg-gradient-to-br from-primary to-primary-hover',
    imgUrl: '@/assets/images/pexels-kampus-8201204.jpg',
  },
  {
    title: 'Crypto Investment',
    desc: 'Member-guided digital asset accounts',
    banner: 'bg-gradient-to-br from-teal-400 to-emerald-600',
    imgUrl: '@/assets/images/crypto-investment.jpg',
  },
]
</script>

<template>
  <section id="services" class="py-24 px-6 bg-surface-50">
    <div class="max-w-5xl mx-auto">
      <div class="mb-14">
        <h2 class="text-3xl font-bold">Member Services</h2>
        <p class="mt-3 text-base text-muted">Everything you need, in one membership.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card v-for="service in services" :key="service.title" class="overflow-hidden">
          <template #header>
            <div :class="['h-32', service.banner]"></div>
          </template>
          <template #content>
            <div class="flex flex-col gap-3">
              <h3 class="font-semibold text-base">{{ service.title }}</h3>
              <p class="text-sm text-muted">{{ service.desc }}</p>
              <Button label="Learn more" size="small" severity="secondary" outlined class="w-fit" />
            </div>
          </template>
        </Card>
      </div>
    </div>
  </section>
</template>
