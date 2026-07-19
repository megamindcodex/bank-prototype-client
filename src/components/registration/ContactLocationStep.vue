<script setup>
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'

const model = defineModel({ type: Object, required: true })

defineProps({
  errors: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['blur-field'])

const countryOptions = ['United States', 'Canada', 'Nigeria', 'Ghana', 'United Kingdom', 'Other']
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
      <label for="phone" class="text-sm font-medium text-primary-hover">Phone number</label>
      <InputText
        id="phone"
        v-model="model.phone"
        type="tel"
        placeholder="e.g. (555) 123-4567"
        class="w-full"
        autocomplete="tel"
        inputmode="tel"
        @blur="emit('blur-field', 'phone')"
      />
      <span v-if="errors.phone" class="text-sm text-red-500">{{ errors.phone }}</span>
    </div>

    <div class="flex flex-col gap-1">
      <label for="country" class="text-sm font-medium text-primary-hover">Country</label>
      <Select
        id="country"
        v-model="model.country"
        :options="countryOptions"
        placeholder="Select"
        class="w-full"
        @blur="emit('blur-field', 'country')"
      />
      <span v-if="errors.country" class="text-sm text-red-500">{{ errors.country }}</span>
    </div>

    <div class="flex flex-col gap-1">
      <label for="state" class="text-sm font-medium text-primary-hover">State</label>
      <InputText
        id="state"
        v-model="model.state"
        placeholder="e.g. California"
        class="w-full"
        autocomplete="address-level1"
        @blur="emit('blur-field', 'state')"
      />
      <span v-if="errors.state" class="text-sm text-red-500">{{ errors.state }}</span>
    </div>
  </div>
</template>
