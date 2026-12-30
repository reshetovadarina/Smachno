<script setup>
import iconClose from '../icons/close.svg'

defineProps({
  isOpen: { type: Boolean, default: false },
  favoritesCount: { type: Number, default: 0 },
  hasActiveFilters: { type: Boolean, default: false },
  isDark: { type: Boolean, default: false },
  themeIcon: { type: String, required: true }
})

const emit = defineEmits(['close', 'reset-filters', 'toggle-theme'])

const handleReset = () => {
  emit('reset-filters')
  emit('close')
}

const handleToggleTheme = () => {
  emit('toggle-theme')
  emit('close')
}
</script>

<template>
  <div v-if="isOpen" class="mobile-dropdown-backdrop" @click="$emit('close')">
    <nav class="mobile-dropdown" aria-label="Мобільна навігація" @click.stop>
      <RouterLink
        to="/"
        class="mobile-nav-item"
        exact-active-class="is-active"
        @click="$emit('close')"
      >
        <span>Каталог</span>
      </RouterLink>

      <RouterLink
        to="/favorites"
        class="mobile-nav-item"
        active-class="is-active"
        @click="$emit('close')"
      >
        <span>Обране</span>
        <span v-if="favoritesCount > 0" class="nav-fav-count">
          {{ favoritesCount }}
        </span>
      </RouterLink>

      <RouterLink
        to="/add"
        class="mobile-nav-item"
        active-class="is-active"
        @click="$emit('close')"
      >
        <span>Додати рецепт</span>
      </RouterLink>

      <button
        v-if="hasActiveFilters"
        type="button"
        class="mobile-nav-item mobile-nav-btn"
        @click="handleReset"
      >
        <span>Скинути фільтр</span>
        <img :src="iconClose" alt="" aria-hidden="true" class="nav-pill-close-icon" />
      </button>

      <div class="mobile-menu-divider" />

      <button type="button" class="mobile-nav-item mobile-nav-btn" @click="handleToggleTheme">
        <img :src="themeIcon" alt="" aria-hidden="true" class="theme-icon" />
        <span>{{ isDark ? 'Світла тема' : 'Темна тема' }}</span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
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

.nav-fav-count {
  background-color: var(--accent-default);
  color: var(--text-on-accent);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 9999px;
}

.nav-pill-close-icon,
.theme-icon {
  width: 16px;
  height: 16px;
  filter: var(--icon-filter);
}
</style>
