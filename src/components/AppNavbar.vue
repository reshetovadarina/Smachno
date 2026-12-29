<script setup>
import { ref, inject, watch } from 'vue'
import { useRoute } from 'vue-router'
import { THEME_KEY } from '../data/constants.js'
import { useFavoritesStore } from '../stores/favorites.js'
import { useFiltersStore } from '../stores/filters.js'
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

const handleResetMobile = () => {
  filtersStore.resetFilters()
  isMobileMenuOpen.value = false
}

const handleToggleThemeMobile = () => {
  toggleTheme()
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
          <img :src="iconClose" alt="" class="nav-pill-close-icon" />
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

    <div v-if="isMobileMenuOpen" class="mobile-dropdown-backdrop" @click="isMobileMenuOpen = false">
      <nav class="mobile-dropdown" aria-label="Мобільна навігація" @click.stop>
        <RouterLink
          to="/"
          class="mobile-nav-item"
          exact-active-class="is-active"
          @click="isMobileMenuOpen = false"
        >
          <span>Каталог</span>
        </RouterLink>

        <RouterLink
          to="/favorites"
          class="mobile-nav-item"
          active-class="is-active"
          @click="isMobileMenuOpen = false"
        >
          <span>Обране</span>
          <span v-if="favoritesStore.favoritesCount > 0" class="nav-fav-count">
            {{ favoritesStore.favoritesCount }}
          </span>
        </RouterLink>

        <RouterLink
          to="/add"
          class="mobile-nav-item"
          active-class="is-active"
          @click="isMobileMenuOpen = false"
        >
          <span>Додати рецепт</span>
        </RouterLink>

        <button
          v-if="filtersStore.hasActiveFilters"
          type="button"
          class="mobile-nav-item mobile-nav-btn"
          @click="handleResetMobile"
        >
          <span>Скинути фільтр</span>
          <img :src="iconClose" alt="" class="nav-pill-close-icon" />
        </button>

        <div class="mobile-menu-divider" />

        <button
          type="button"
          class="mobile-nav-item mobile-nav-btn"
          @click="handleToggleThemeMobile"
        >
          <img :src="themeToggle.icon" alt="" class="theme-icon" />
          <span>{{ isDark ? 'Світла тема' : 'Темна тема' }}</span>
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

.nav-pill-close-icon {
  width: 14px;
  height: 14px;
  filter: var(--icon-filter);
}

.mobile-dropdown-backdrop {
  position: fixed;
  inset: 62px 0 0 0;
  background: rgba(15, 23, 42, 0.35);
  z-index: 90;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  padding: 8px 16px;
}

.mobile-dropdown {
  width: min(260px, 100%);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  padding: 8px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.14);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  font-family: var(--font-text);
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-primary);
  text-decoration: none;
  transition: background-color 0.15s;
}

.mobile-nav-item.is-active {
  background-color: var(--accent-soft);
  color: var(--accent-default);
  font-weight: 600;
}

.mobile-nav-btn {
  width: 100%;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.mobile-menu-divider {
  height: 1px;
  background-color: var(--border-default);
  margin: 4px 0;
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
