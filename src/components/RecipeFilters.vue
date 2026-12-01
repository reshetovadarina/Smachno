<script setup>
import { useTemplateRef, onMounted } from 'vue'
import iconSearch from '../icons/search.svg'
import iconClose from '../icons/close.svg'
import iconChevronDown from '../icons/chevron-down.svg'

defineProps({
  searchQuery: {
    type: String,
    default: ''
  },
  selectedCategory: {
    type: String,
    default: ''
  }
})

defineEmits(['update:searchQuery', 'update:selectedCategory'])

const searchInput = useTemplateRef('searchInput')

onMounted(() => {
  searchInput.value?.focus()
})
</script>

<template>
  <div class="filters-bar">
    <div class="search-wrapper">
      <img :src="iconSearch" alt="Пошук" class="search-icon-left" />

      <input
        ref="searchInput"
        :value="searchQuery"
        @input="$emit('update:searchQuery', $event.target.value)"
        type="text"
        placeholder="Пошук рецепта за назвою"
        class="search-input"
      />

      <button
        v-if="searchQuery"
        @click="$emit('update:searchQuery', '')"
        type="button"
        class="search-clear-btn"
        aria-label="Очистити пошук"
      >
        <img :src="iconClose" alt="Очистити" class="search-icon-close" />
      </button>
    </div>

    <div class="select-wrapper">
      <select
        :value="selectedCategory"
        @change="$emit('update:selectedCategory', $event.target.value)"
        class="category-select"
        aria-label="Категорія"
      >
        <option value="">Усі категорії</option>
        <option value="Сніданок">Сніданок</option>
        <option value="Обід">Обід</option>
        <option value="Вечеря">Вечеря</option>
        <option value="Десерт">Десерт</option>
      </select>
      <img :src="iconChevronDown" alt="" class="select-icon-arrow" />
    </div>
  </div>
</template>
<style scoped>
.filters-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
}

.search-wrapper {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
}

.search-icon-left {
  position: absolute;
  left: 16px;
  width: 18px;
  height: 18px;
  pointer-events: none;
  opacity: 0.55;
}

.search-input {
  width: 100%;
  padding: 12px 40px 12px 44px;
  font-family: var(--font-text);
  font-size: 0.95rem;
  color: #241911;
  background-color: #ffffff;
  border: 1px solid var(--border-default);
  border-radius: 12px;
  outline: none;
  transition: border-color 0.2s;
}

.search-input::placeholder {
  color: #706256;
}

.search-input:focus {
  border-color: var(--accent-default);
}

.search-clear-btn {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  opacity: 0.6;
}

.search-clear-btn:hover {
  opacity: 1;
  background-color: #f2ebe1;
}

.search-icon-close {
  width: 16px;
  height: 16px;
}

.select-wrapper {
  position: relative;
  width: 240px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

.category-select {
  width: 100%;
  padding: 12px 40px 12px 16px;
  font-family: var(--font-text);
  font-size: 0.95rem;
  color: var(--text-primary);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  outline: none;
  appearance: none;
  cursor: pointer;
  transition: border-color 0.2s;
}

.category-select:focus {
  border-color: var(--accent-default);
}

.select-icon-arrow {
  position: absolute;
  right: 14px;
  width: 16px;
  height: 16px;
  pointer-events: none;
  opacity: 0.65;
  filter: var(--icon-filter);
}

@media (max-width: 768px) {
  .filters-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .select-wrapper {
    width: 100%;
  }
}
</style>
