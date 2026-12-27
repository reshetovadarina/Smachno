<script setup>
import { useTemplateRef, onMounted } from 'vue'
import { categoryOptions } from '../data/constants.js'
import BaseInput from './Base/BaseInput.vue'
import BaseSelect from './Base/BaseSelect.vue'
import iconSearch from '../icons/search.svg'

const searchQuery = defineModel('searchQuery', { type: String, default: '' })
const selectedCategory = defineModel('selectedCategory', { type: String, default: '' })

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
        v-model="searchQuery"
        :icon="iconSearch"
        placeholder="Пошук рецепта за назвою"
        clearable
      />
    </div>

    <div class="select-column">
      <BaseSelect
        v-model="selectedCategory"
        placeholder="Усі категорії"
        aria-label="Категорія"
        :options="categoryOptions"
      />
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

@media (max-width: 640px) {
  .filters-row,
  .recipe-filters {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    gap: 10px;
  }

  .search-input-wrap,
  .search-box,
  .category-select {
    width: 100%;
    max-width: 100%;
  }
}
</style>
