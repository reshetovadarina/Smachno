<script setup>
import { provide } from 'vue'
import { THEME_KEY } from './data/constants.js'
import AppNavbar from './components/AppNavbar.vue'
import { useTheme } from './composables/useTheme.js'

const { isDark, themeToggle, toggleTheme } = useTheme()

provide(THEME_KEY, {
  isDark,
  themeToggle,
  toggleTheme
})
</script>

<template>
  <AppNavbar />

  <main class="container">
    <RouterView />
  </main>
</template>

<style scoped>
.container {
  width: 100%;
  margin: 0;
  padding: 32px 64px 64px;
  font-family: var(--font-text);
}

@media (max-width: 768px) {
  .container {
    padding: 20px 16px 48px;
  }
}
</style>
