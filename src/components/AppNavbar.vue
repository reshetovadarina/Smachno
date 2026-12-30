<script setup>
import { ref, inject, watch } from 'vue'
import { useRoute } from 'vue-router'
import { THEME_KEY } from '../data/constants.js'
import { useFavoritesStore } from '../stores/favorites.js'
import { useFiltersStore } from '../stores/filters.js'
import MobileNavMenu from './MobileNavMenu.vue'
import iconChefHat from '../icons/chef-hat.svg'
import iconMoon from '../icons/moon.svg'
import iconMenu from '../icons/menu.svg'
import iconClose from '../icons/close.svg'

const { isDark, themeToggle, toggleTheme } = inject(THEME_KEY, {
  isDark: ref(false),
  themeToggle: ref({ icon: iconMoon, ariaLabel: 'Увімкнути темну тему' }),
  toggleTheme: () => {}
})

const route = useRoute()
const favoritesStore = useFavoritesStore()
const filtersStore = useFiltersStore()
const isMobileMenuOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
  }
)

const handleLogoClick = () => {
  filtersStore.resetFilters()
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="app-navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="brand-logo" @click="handleLogoClick">
        <span class="brand-badge">
          <img :src="iconChefHat" alt="" aria-hidden="true" class="brand-icon" />
        </span>
        <span class="brand-name">Смачно</span>
      </RouterLink>

      <nav class="navbar-actions desktop-nav" aria-label="Головна навігація">
        <button
          v-if="filtersStore.hasActiveFilters"
          type="button"
          class="nav-pill"
          title="Скинути активний пошук та категорію"
          @click="filtersStore.resetFilters"
        >
          <span class="nav-pill-text">Скинути фільтр</span>
          <img :src="iconClose" alt="" aria-hidden="true" class="nav-pill-close-icon" />
        </button>

        <RouterLink to="/" class="nav-pill" exact-active-class="is-active">
          <span class="nav-pill-text">Каталог</span>
        </RouterLink>

        <RouterLink to="/favorites" class="nav-pill" active-class="is-active">
          <span class="nav-pill-text">Обране</span>
          <span v-if="favoritesStore.favoritesCount > 0" class="nav-fav-count">
            {{ favoritesStore.favoritesCount }}
          </span>
        </RouterLink>

        <RouterLink to="/add" class="nav-pill" active-class="is-active">
          <span class="nav-pill-text">Додати рецепт</span>
        </RouterLink>

        <button
          type="button"
          class="theme-toggle-btn"
          :aria-label="themeToggle.ariaLabel"
          @click="toggleTheme"
        >
          <img :src="themeToggle.icon" alt="" aria-hidden="true" class="theme-icon" />
        </button>
      </nav>

      <div class="mobile-controls">
        <button
          type="button"
          class="theme-toggle-btn"
          :aria-label="themeToggle.ariaLabel"
          @click="toggleTheme"
        >
          <img :src="themeToggle.icon" alt="" aria-hidden="true" class="theme-icon" />
        </button>

        <button
          type="button"
          class="burger-btn"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Відкрити меню"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <img
            :src="isMobileMenuOpen ? iconClose : iconMenu"
            alt=""
            aria-hidden="true"
            class="burger-icon"
          />
        </button>
      </div>
    </div>

    <MobileNavMenu
      :is-open="isMobileMenuOpen"
      :favorites-count="favoritesStore.favoritesCount"
      :has-active-filters="filtersStore.hasActiveFilters"
      :is-dark="isDark"
      :theme-icon="themeToggle.icon"
      @close="isMobileMenuOpen = false"
      @reset-filters="filtersStore.resetFilters"
      @toggle-theme="toggleTheme"
    />
  </header>
</template>

<style scoped>
.app-navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border-default);
}

.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.brand-badge {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: var(--accent-default);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.brand-icon {
  width: 20px;
  height: 20px;
  filter: brightness(0) invert(1);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text-primary);
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 9999px;
  border: 1px solid transparent;
  background-color: transparent;
  font-family: var(--font-text);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.nav-pill:hover {
  background-color: var(--bg-subtle);
}

.nav-pill.is-active {
  background-color: var(--accent-soft);
  color: var(--accent-default);
  font-weight: 600;
}

.nav-fav-count {
  background-color: var(--accent-default);
  color: var(--text-on-accent);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 9999px;
}

.theme-toggle-btn {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.2s;
}

.theme-toggle-btn:hover {
  border-color: var(--accent-default);
}

.theme-icon,
.nav-pill-close-icon {
  width: 16px;
  height: 16px;
  filter: var(--icon-filter);
}

.mobile-controls {
  display: none;
  align-items: center;
  gap: 8px;
}

.burger-btn {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.burger-icon {
  width: 20px;
  height: 20px;
  filter: var(--icon-filter);
}

@media (max-width: 768px) {
  .navbar-inner {
    padding: 12px 16px;
  }

  .desktop-nav {
    display: none;
  }

  .mobile-controls {
    display: flex;
  }
}
</style>
