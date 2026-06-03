<script setup>
const features = [
  {
    icon: 'pi-send',
    title: 'Instant Transfers',
    desc: 'Send money to anyone, anywhere in seconds with zero delays.',
  },
  {
    icon: 'pi-bitcoin',
    title: 'Crypto Deposits',
    desc: 'Fund your account using Bitcoin and other major cryptocurrencies.',
  },
  {
    icon: 'pi-shield',
    title: 'Bank-grade Security',
    desc: 'Your funds and data are protected with enterprise-level encryption.',
  },
  {
    icon: 'pi-list',
    title: 'Transaction History',
    desc: 'Full transparency with detailed logs of every transaction you make.',
  },
  {
    icon: 'pi-wallet',
    title: 'Smart Wallet',
    desc: 'Manage your balance, deposits, and withdrawals all in one place.',
  },
  {
    icon: 'pi-clock',
    title: '24/7 Availability',
    desc: 'Access your account and funds any time, day or night, all year round.',
  },
]
</script>

<template>
  <section class="py-24 px-6">
    <div class="max-w-5xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold">Everything you need, in one place</h2>
        <p class="mt-3 text-base" style="color: var(--p-text-muted-color)">
          Powerful features designed to simplify your everyday banking experience.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card v-for="feature in features" :key="feature.title" class="h-full">
          <template #content>
            <div class="flex flex-col gap-4 p-1">
              <div
                class="w-11 h-11 rounded-xl flex items-center justify-center"
                style="background: color-mix(in srgb, var(--p-primary-color) 12%, transparent)"
              >
                <i :class="`pi ${feature.icon} text-xl`" style="color: var(--p-primary-color)"></i>
              </div>
              <h3 class="font-semibold text-base">{{ feature.title }}</h3>
              <p class="text-sm leading-relaxed" style="color: var(--p-text-muted-color)">
                {{ feature.desc }}
              </p>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </section>
</template>
