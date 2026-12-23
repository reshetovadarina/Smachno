<script setup>
import { ref, inject } from 'vue'
import { THEME_KEY } from '../data/constants.js'
import { useFavoritesStore } from '../stores/favorites.js'
import { useFiltersStore } from '../stores/filters.js'
import iconChefHat from '../icons/chef-hat.svg'
import iconMoon from '../icons/moon.svg'

const { themeToggle, toggleTheme } = inject(THEME_KEY, {
  isDark: ref(false),
  themeToggle: ref({ icon: iconMoon, ariaLabel: 'Увімкнути темну тему' }),
  toggleTheme: () => {}
})

const favoritesStore = useFavoritesStore()
const filtersStore = useFiltersStore()
</script>

<template>
  <header class="app-navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="brand-logo" @click="filtersStore.resetFilters">
        <span class="brand-badge">
          <img :src="iconChefHat" alt="Логотип Смачно" class="brand-icon" />
        </span>
        <span class="brand-name">Смачно</span>
      </RouterLink>

      <nav class="navbar-actions" aria-label="Головна навігація">
        <button
          v-if="filtersStore.hasActiveFilters"
          type="button"
          class="nav-pill"
          title="Скинути активний пошук та категорію"
          @click="filtersStore.resetFilters"
        >
          <span class="nav-pill-text">Скинути фільтр ✕</span>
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
          <img :src="themeToggle.icon" alt="Тема" class="theme-icon" />
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-navbar {
  width: 100%;
  border-bottom: 1px solid var(--border-default);
  background-color: var(--navbar-bg);
}

.navbar-inner {
  width: 100%;
  padding: 16px 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-primary);
  cursor: pointer;
  text-decoration: none;
}

.brand-badge {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background-color: var(--accent-default);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-icon {
  width: 20px;
  height: 20px;
  filter: brightness(0) invert(1);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-pill {
  font-family: var(--font-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.2;
  padding: 6px 14px;
  border-radius: 9999px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
  text-decoration: none;
}

.nav-pill.is-active {
  background-color: var(--accent-soft);
  color: var(--accent-default);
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
  background: transparent;
  border: 1px solid transparent;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.theme-toggle-btn:hover {
  background-color: var(--bg-subtle);
}

.theme-icon {
  width: 18px;
  height: 18px;
  filter: var(--icon-filter);
}

@media (max-width: 768px) {
  .navbar-inner {
    padding: 12px 16px;
  }
  .nav-pill-text {
    display: none;
  }
}
</style>
