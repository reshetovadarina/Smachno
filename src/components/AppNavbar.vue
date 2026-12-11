<script setup>
import iconChefHat from '../icons/chef-hat.svg'

defineProps({
  activePage: {
    type: String,
    required: true
  },
  favoritesCount: {
    type: Number,
    default: 0
  },
  themeToggle: {
    type: Object,
    required: true
  }
})

defineEmits(['update:activePage', 'toggle-theme'])
</script>
<template>
  <header class="app-navbar">
    <div class="navbar-inner">
      <div class="brand-logo" @click="$emit('update:activePage', 'catalog')">
        <span class="brand-badge">
          <img :src="iconChefHat" alt="Логотип Смачно" class="brand-icon" />
        </span>
        <span class="brand-name">Смачно</span>
      </div>

      <div class="navbar-actions">
        <button
          type="button"
          class="nav-pill"
          :class="{ 'is-active': activePage === 'catalog' }"
          @click="$emit('update:activePage', 'catalog')"
        >
          <span class="nav-pill-text">Каталог</span>
        </button>

        <button
          type="button"
          class="nav-pill"
          :class="{ 'is-active': activePage === 'favorites' }"
          @click="$emit('update:activePage', 'favorites')"
        >
          <span class="nav-pill-text">Обране</span>
          <span v-if="favoritesCount > 0" class="nav-fav-count">{{ favoritesCount }}</span>
        </button>

        <button
          type="button"
          class="nav-pill"
          :class="{ 'is-active': activePage === 'add' }"
          @click="$emit('update:activePage', activePage === 'add' ? 'catalog' : 'add')"
        >
          <span class="nav-pill-text">
            {{ activePage === 'add' ? 'Каталог' : 'Додати рецепт' }}
          </span>
        </button>

        <button
          type="button"
          class="theme-toggle-btn"
          :aria-label="themeToggle.ariaLabel"
          @click="$emit('toggle-theme')"
        >
          <img :src="themeToggle.icon" alt="Тема" class="theme-icon" />
        </button>
      </div>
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
