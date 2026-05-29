import { ref } from 'vue'

export function useFormValidation(schema) {
  const errors = ref({})
  const isValid = ref(false)

  function validate(data) {
    const result = schema.safeParse(data)
    isValid.value = result.success
    if (result.success) {
      errors.value = {}
      return true
    }
    const flat = {}
    for (const [field, messages] of Object.entries(result.error.flatten().fieldErrors)) {
      flat[field] = messages[0]
    }
    errors.value = flat
    return false
  }

  function validateField(field, data) {
    const result = schema.safeParse(data)
    isValid.value = result.success
    if (result.success) {
      const { [field]: _, ...rest } = errors.value
      errors.value = rest
      return
    }
    const fieldErrors = result.error.flatten().fieldErrors
    if (fieldErrors[field]) {
      errors.value = { ...errors.value, [field]: fieldErrors[field][0] }
    } else {
      const { [field]: _, ...rest } = errors.value
      errors.value = rest
    }
  }

  function setError(field, message) {
    errors.value = { ...errors.value, [field]: message }
    isValid.value = false
  }

  function clearErrors() {
    errors.value = {}
    isValid.value = false
  }

  return { errors, isValid, validate, validateField, setError, clearErrors }
}
