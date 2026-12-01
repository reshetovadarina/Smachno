<script setup>
import { useTemplateRef, onMounted } from 'vue'
import BaseInput from './Base/BaseInput.vue'
import BaseSelect from './Base/BaseSelect.vue'
import iconSearch from '../icons/search.svg'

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
        :model-value="searchQuery"
        :icon="iconSearch"
        placeholder="Пошук рецепта за назвою"
        clearable
        @update:model-value="$emit('update:searchQuery', $event)"
      />
    </div>

    <div class="select-column">
      <BaseSelect
        :model-value="selectedCategory"
        placeholder="Усі категорії"
        aria-label="Категорія"
        :options="categoryOptions"
        @update:model-value="$emit('update:selectedCategory', $event)"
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
