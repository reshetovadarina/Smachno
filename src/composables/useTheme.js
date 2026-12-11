import { ref, computed, watch } from 'vue'
import { THEME_STORAGE_KEY } from '../data/constants.js'
import iconSun from '../icons/sun.svg'
import iconMoon from '../icons/moon.svg'

export function useTheme() {
  const isDark = ref(localStorage.getItem(THEME_STORAGE_KEY) === 'dark')

  const themeToggle = computed(() =>
    isDark.value
      ? { icon: iconSun, ariaLabel: 'Увімкнути світлу тему' }
      : { icon: iconMoon, ariaLabel: 'Увімкнути темну тему' }
  )

  const toggleTheme = () => {
    isDark.value = !isDark.value
  }

  watch(
    isDark,
    (darkValue) => {
      document.documentElement.classList.toggle('dark', darkValue)
      localStorage.setItem(THEME_STORAGE_KEY, darkValue ? 'dark' : 'light')
    },
    { immediate: true }
  )

  return {
    isDark,
    themeToggle,
    toggleTheme
  }
}
