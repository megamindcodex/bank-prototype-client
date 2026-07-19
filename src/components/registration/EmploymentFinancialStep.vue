<script setup>
import InputText from 'primevue/inputtext'
import InputMask from 'primevue/inputmask'

const model = defineModel({ type: Object, required: true })

defineProps({
  errors: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['blur-field'])
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
      <label for="occupation" class="text-sm font-medium text-primary-hover">Job occupation</label>
      <InputText
        id="occupation"
        v-model="model.occupation"
        placeholder="e.g. Software Engineer"
        class="w-full"
        @blur="emit('blur-field', 'occupation')"
      />
      <span v-if="errors.occupation" class="text-sm text-red-500">{{ errors.occupation }}</span>
    </div>

    <div class="flex flex-col gap-1">
      <label for="profession" class="text-sm font-medium text-primary-hover">Profession</label>
      <InputText
        id="profession"
        v-model="model.profession"
        placeholder="e.g. Information Technology"
        class="w-full"
        @blur="emit('blur-field', 'profession')"
      />
      <span v-if="errors.profession" class="text-sm text-red-500">{{ errors.profession }}</span>
    </div>

    <div class="flex flex-col gap-1">
      <label for="ssn" class="text-sm font-medium text-primary-hover">SSN</label>
      <InputMask
        id="ssn"
        v-model="model.ssn"
        mask="999-99-9999"
        placeholder="XXX-XX-XXXX"
        class="w-full"
        @blur="emit('blur-field', 'ssn')"
      />
      <span v-if="errors.ssn" class="text-sm text-red-500">{{ errors.ssn }}</span>
    </div>

    <div class="flex flex-col gap-1">
      <label for="taxRefund" class="text-sm font-medium text-primary-hover">Last tax refund request</label>
      <InputText
        id="taxRefund"
        v-model="model.taxRefund"
        placeholder="e.g. 2025 filing year"
        class="w-full"
        @blur="emit('blur-field', 'taxRefund')"
      />
      <span v-if="errors.taxRefund" class="text-sm text-red-500">{{ errors.taxRefund }}</span>
    </div>
  </div>
</template>
