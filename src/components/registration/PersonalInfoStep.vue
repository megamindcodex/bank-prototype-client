<script setup>
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import InputNumber from 'primevue/inputnumber'

const model = defineModel({ type: Object, required: true })

defineProps({
  errors: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['blur-field'])

const genderOptions = ['Male', 'Female', 'Non-binary', 'Prefer not to say']
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
      <label for="email" class="text-sm font-medium text-primary-hover">Email</label>
      <InputText
        id="email"
        v-model="model.email"
        type="email"
        placeholder="you@example.com"
        class="w-full"
        autocomplete="email"
        @blur="emit('blur-field', 'email')"
      />
      <span v-if="errors.email" class="text-sm text-red-500">{{ errors.email }}</span>
    </div>

    <div class="flex flex-col gap-1">
      <label for="firstName" class="text-sm font-medium text-primary-hover">
        First name <span class="text-xs font-normal text-surface-500">(as on ID/driver's license)</span>
      </label>
      <InputText
        id="firstName"
        v-model="model.firstName"
        placeholder="e.g. Emmanuel"
        class="w-full"
        autocomplete="given-name"
        @blur="emit('blur-field', 'firstName')"
      />
      <span v-if="errors.firstName" class="text-sm text-red-500">{{ errors.firstName }}</span>
    </div>

    <div class="flex flex-col gap-1">
      <label for="middleName" class="text-sm font-medium text-primary-hover">Middle name</label>
      <InputText
        id="middleName"
        v-model="model.middleName"
        placeholder="e.g. Kofi"
        class="w-full"
        autocomplete="additional-name"
        @blur="emit('blur-field', 'middleName')"
      />
      <span v-if="errors.middleName" class="text-sm text-red-500">{{ errors.middleName }}</span>
    </div>

    <div class="flex flex-col gap-1">
      <label for="lastName" class="text-sm font-medium text-primary-hover">Last name</label>
      <InputText
        id="lastName"
        v-model="model.lastName"
        placeholder="e.g. Anik"
        class="w-full"
        autocomplete="family-name"
        @blur="emit('blur-field', 'lastName')"
      />
      <span v-if="errors.lastName" class="text-sm text-red-500">{{ errors.lastName }}</span>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <div class="flex flex-col gap-1">
        <label for="gender" class="text-sm font-medium text-primary-hover">Gender</label>
        <Select
          id="gender"
          v-model="model.gender"
          :options="genderOptions"
          placeholder="Select"
          class="w-full"
          @blur="emit('blur-field', 'gender')"
        />
        <span v-if="errors.gender" class="text-sm text-red-500">{{ errors.gender }}</span>
      </div>

      <div class="flex flex-col gap-1">
        <label for="age" class="text-sm font-medium text-primary-hover">Age</label>
        <InputNumber
          id="age"
          v-model="model.age"
          placeholder="e.g. 29"
          :min="18"
          :max="120"
          :use-grouping="false"
          class="w-full"
          input-class="w-full"
          @blur="emit('blur-field', 'age')"
        />
        <span v-if="errors.age" class="text-sm text-red-500">{{ errors.age }}</span>
      </div>
    </div>
  </div>
</template>
