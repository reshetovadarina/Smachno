import { ref, computed, unref } from 'vue'

export function useRecipeFilters(recipes, { activePage, isFavorite } = {}) {
  const query = ref('')
  const category = ref('')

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

  const resetFilters = () => {
    query.value = ''
    category.value = ''
  }

  return {
    query,
    category,
    filteredRecipes,
    resultsCountText,
    resetFilters
  }
}
