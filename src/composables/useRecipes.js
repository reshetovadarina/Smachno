import { ref, computed, watch, onMounted, onUnmounted, unref } from 'vue'
import { RECIPE_OF_DAY_ID, recipesList } from '../data/recipes.js'
import { CUSTOM_RECIPES_STORAGE_KEY } from '../data/constants.js'
import { validateRecipesArray } from '../utils/validation.js'
import { fetchRecipesFromApi } from '../utils/mealDbApi.js'

export function useRecipes({ activePage, isFavorite } = {}) {
  const customRecipes = ref(validateRecipesArray(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY)))
  const apiRecipes = ref([])

  const loading = ref(false)
  const error = ref(null)

  const searchQuery = ref('')
  const selectedCategory = ref('')

  const recipes = computed(() => [...customRecipes.value, ...recipesList, ...apiRecipes.value])

  const recipeOfDay = computed(
    () => recipes.value.find((recipe) => recipe.id === RECIPE_OF_DAY_ID) || recipes.value[0] || null
  )

  const filteredRecipes = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    const onlyFavorites = unref(activePage) === 'favorites'

    return recipes.value.filter((recipe) => {
      const matchesFavorites = !onlyFavorites || (isFavorite ? isFavorite(recipe.id) : true)
      const matchesSearch = !query || recipe.title.toLowerCase().includes(query)
      const matchesCategory = !selectedCategory.value || recipe.category === selectedCategory.value
      return matchesFavorites && matchesSearch && matchesCategory
    })
  })

  const resultsCountText = computed(() => {
    const count = filteredRecipes.value.length
    if (count === 1) return 'Знайдено: 1 рецепт'
    if (count >= 2 && count <= 4) return `Знайдено: ${count} рецепти`
    return `Знайдено: ${count} рецептів`
  })

  async function loadRecipes(query = searchQuery.value) {
    loading.value = true
    error.value = null
    try {
      apiRecipes.value = await fetchRecipesFromApi(query)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  const addRecipe = (newRecipe) => {
    customRecipes.value.unshift(newRecipe)
    localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(customRecipes.value))
  }

  const resetFilters = () => {
    searchQuery.value = ''
    selectedCategory.value = ''
  }

  let debounceTimer = null
  watch(searchQuery, (newQuery) => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      loadRecipes(newQuery)
    }, 400)
  })

  onMounted(() => {
    loadRecipes('')
  })

  onUnmounted(() => {
    clearTimeout(debounceTimer)
  })

  return {
    recipes,
    recipeOfDay,
    loading,
    error,
    searchQuery,
    selectedCategory,
    filteredRecipes,
    resultsCountText,
    loadRecipes,
    addRecipe,
    resetFilters
  }
}
