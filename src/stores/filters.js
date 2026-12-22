import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useFiltersStore = defineStore('filters', () => {
  const query = ref('')
  const debouncedQuery = ref('')
  const category = ref('')

  let debounceTimer = null
  watch(query, (newVal) => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      debouncedQuery.value = newVal.trim()
    }, 400)
  })

  const hasActiveFilters = computed(() => Boolean(query.value.trim()) || Boolean(category.value))

  const setSearchQuery = (newQuery) => {
    query.value = String(newQuery ?? '')
  }

  const setCategory = (newCategory) => {
    category.value = String(newCategory ?? '')
  }

  const resetFilters = () => {
    clearTimeout(debounceTimer)
    query.value = ''
    debouncedQuery.value = ''
    category.value = ''
  }

  return {
    query,
    debouncedQuery,
    category,
    hasActiveFilters,
    setSearchQuery,
    setCategory,
    resetFilters
  }
})
