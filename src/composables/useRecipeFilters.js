import { ref, computed, watch, unref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useRecipeFilters(recipes, { activePage, isFavorite } = {}) {
  const route = useRoute()
  const router = useRouter()

  const query = ref(String(route.query.q || ''))
  const category = ref(String(route.query.category || ''))

  watch([query, category], ([newQuery, newCategory]) => {
    const nextQuery = { ...route.query }

    if (newQuery.trim()) {
      nextQuery.q = newQuery.trim()
    } else {
      delete nextQuery.q
    }

    if (newCategory) {
      nextQuery.category = newCategory
    } else {
      delete nextQuery.category
    }

    router.replace({ query: nextQuery })
  })

  watch(
    () => route.query,
    (routeQuery) => {
      const urlQ = String(routeQuery.q || '')
      const urlCategory = String(routeQuery.category || '')

      if (query.value !== urlQ) query.value = urlQ
      if (category.value !== urlCategory) category.value = urlCategory
    }
  )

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
