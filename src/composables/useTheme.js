import { ref } from 'vue'

const isDark = ref(localStorage.getItem('theme') === 'dark')

document.documentElement.classList.toggle('dark', isDark.value)

export function useTheme() {
  function toggle() {
    isDark.value = !isDark.value
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  return { isDark, toggle }
}
