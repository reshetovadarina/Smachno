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

<style>
.catalog-heading {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 24px;
  text-align: left;
}

.results-count-text {
  font-family: var(--font-text);
  font-size: 14px;
  font-weight: 400;
  color: var(--text-muted);
  margin-top: 12px;
  margin-bottom: 28px;
}

.catalog-controls-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.catalog-filters-grow {
  flex: 1;
}

.empty-state-box {
  width: 100%;
  padding: 64px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.empty-state-icon {
  width: 44px;
  height: 44px;
  padding: 10px;
  border-radius: 50%;
  background-color: var(--accent-soft);
  margin-bottom: 4px;
  filter: var(--icon-filter);
}

.empty-state-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
}

.empty-state-desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 8px;
}
</style>
