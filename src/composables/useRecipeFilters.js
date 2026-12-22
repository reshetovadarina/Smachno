import { computed, watch, unref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useFiltersStore } from '../stores/filters.js'

export function useRecipeFilters(recipes, { activePage, isFavorite } = {}) {
  const route = useRoute()
  const router = useRouter()
  const filtersStore = useFiltersStore()
  const { query, category } = storeToRefs(filtersStore)

  if (route.query.q && query.value !== String(route.query.q)) {
    filtersStore.setSearchQuery(route.query.q)
  }
  if (route.query.category && category.value !== String(route.query.category)) {
    filtersStore.setCategory(route.query.category)
  }

  watch([query, category], ([newQuery, newCategory]) => {
    const nextQuery = { ...route.query }

    if (newQuery.trim()) nextQuery.q = newQuery.trim()
    else delete nextQuery.q

    if (newCategory) nextQuery.category = newCategory
    else delete nextQuery.category

    router.replace({ query: nextQuery })
  })

  const filteredRecipes = computed(() => {
    const search = query.value.trim().toLowerCase()
    const list = unref(recipes) || []
    const onlyFavorites = unref(activePage) === 'favorites'

    return list.filter((recipe) => {
      const matchesFavorites = !onlyFavorites || (isFavorite ? isFavorite(recipe.id) : true)
      const matchesSearch = !search || recipe.title.toLowerCase().includes(search)
      const matchesCategory = !category.value || recipe.category === category.value
      return matchesFavorites && matchesSearch && matchesCategory
    })
  })

  const resultsCountText = computed(() => {
    const count = filteredRecipes.value.length
    if (count === 1) return 'Знайдено: 1 рецепт'
    if (count >= 2 && count <= 4) return `Знайдено: ${count} рецепти`
    return `Знайдено: ${count} рецептів`
  })

  return {
    query,
    category,
    filteredRecipes,
    resultsCountText,
    resetFilters: filtersStore.resetFilters
  }
}
