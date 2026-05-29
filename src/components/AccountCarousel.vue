
<script setup>
import { useAccountStore } from '@/stores/accountStore'
import { storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import SkeletonAccountCarousel from '@/components/skeletons/skeleton-AccountCarousel.vue'
import { useErrorHandler } from '@/composables/useErrorHandler'
import { IconEye, IconEyeSlash } from '@/components/icons'

const { handleError } = useErrorHandler()

const accountStore = useAccountStore()
const { getAccountsRequest, toggleBalanceVisibility } = accountStore
const { accounts, isBalanceVisible } = storeToRefs(accountStore)

const emit = defineEmits(['update:page'])

const isLoadingAccounts = ref(false)

async function handle_getAccounts() {
  try {
    isLoadingAccounts.value = true
    await getAccountsRequest()
  } catch (err) {
    handleError(err)
  } finally {
    isLoadingAccounts.value = false
  }
}

function onPageChane(page) {
  emit('update:page', page)
}

onMounted(async () => {
  await handle_getAccounts()
  //   console.log(accounts.value)
})
</script>
<template>
  <div v-if="accounts.length > 0 && !isLoadingAccounts" class="w-full p-4">
    <Carousel :value="accounts" :showNavigators="false" @update:page="onPageChane">
      <template #item="slotProps">
        <div class="flex flex-col gap-6 py-6 px-4 bg-mist-800 border border-mist-600 rounded-xl">
          <!-- col-1 -->
          <div class="w-full flex justify-between">
            <div class="flex flex-col gap-1">
              <span class="text-left text-xl font-bold">{{ slotProps.data.type }}</span>
              <span class="text-left">{{ slotProps.data.accountNumber }}</span>
            </div>
            <div>
              <span class="text-right">access</span>
            </div>
          </div>

          <!-- col-2 -->
          <div class="flex justify-between">
            <div class="flex text-left">
              <IconEye
                v-if="!isBalanceVisible"
                :size="25"
                class="self-end cursor-pointer"
                @click="toggleBalanceVisibility"
              />
              <IconEyeSlash
                v-else
                :size="25"
                class="self-end cursor-pointer"
                @click="toggleBalanceVisibility"
              />
            </div>
            <div class="flex flex-col text-right">
              <span>Account Balance</span>
              <span v-if="!isBalanceVisible" class="text-xl font-bold"
                >${{ slotProps.data.balance }}.00</span
              >
              <span v-else class="text-xl font-bold">******</span>
            </div>
          </div>
        </div>
      </template>
    </Carousel>
  </div>
  <div class="w-full flex items-center justify-center p-4" v-if="isLoadingAccounts">
    <SkeletonAccountCarousel />
  </div>
</template>

