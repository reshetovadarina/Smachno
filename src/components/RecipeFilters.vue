<script setup>
import { useTemplateRef, onMounted } from 'vue'
import BaseInput from './Base/BaseInput.vue'
import BaseSelect from './Base/BaseSelect.vue'
import iconSearch from '../icons/search.svg'

const searchQuery = defineModel('searchQuery', { type: String, default: '' })
const selectedCategory = defineModel('selectedCategory', { type: String, default: '' })

const categoryOptions = [
  { label: 'Сніданок', value: 'Сніданок' },
  { label: 'Обід', value: 'Обід' },
  { label: 'Вечеря', value: 'Вечеря' },
  { label: 'Десерт', value: 'Десерт' }
]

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
