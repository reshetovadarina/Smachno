<script setup>
import { useTemplateRef, onMounted } from 'vue'
import BaseInput from './Base/BaseInput.vue'
import iconSearch from '../icons/search.svg'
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
    <div class="search-column">
      <BaseInput
        ref="searchInput"
        :model-value="searchQuery"
        :icon="iconSearch"
        placeholder="Пошук рецепта за назвою"
        clearable
        @update:model-value="$emit('update:searchQuery', $event)"
      />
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

.search-column {
  flex: 1;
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
