import { ref, computed, watch, onUnmounted } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { RECIPE_OF_DAY_ID, recipesList } from '../data/recipes.js'
import { CUSTOM_RECIPES_STORAGE_KEY } from '../data/constants.js'
import { validateRecipesArray } from '../utils/validation.js'
import { fetchRecipesFromApi } from '../utils/mealDbApi.js'

export function useRecipes() {
  const customRecipes = ref(validateRecipesArray(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY)))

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

  onUnmounted(() => {
    clearTimeout(debounceTimer)
  })

  const {
    data: apiRecipes,
    isPending: isLoading,
    error: queryError,
    refetch: loadRecipes
  } = useQuery({
    queryKey: ['recipes', debouncedQuery, category],
    queryFn: ({ signal }) => fetchRecipesFromApi(debouncedQuery.value, { signal })
  })

  const error = computed(() => queryError.value?.message || null)

  const recipes = computed(() => [
    ...customRecipes.value,
    ...recipesList,
    ...(apiRecipes.value || [])
  ])

  const filteredRecipes = computed(() => {
    const search = debouncedQuery.value.toLowerCase()
    return recipes.value.filter((recipe) => {
      const matchesSearch = !search || recipe.title.toLowerCase().includes(search)
      const matchesCategory = !category.value || recipe.category === category.value
      return matchesSearch && matchesCategory
    })
  })

  const recipeOfDay = computed(
    () => recipes.value.find((recipe) => recipe.id === RECIPE_OF_DAY_ID) || recipes.value[0] || null
  )

  const addRecipe = (newRecipe) => {
    customRecipes.value.unshift(newRecipe)
    localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(customRecipes.value))
  }

  return {
    recipes,
    filteredRecipes,
    recipeOfDay,
    query,
    debouncedQuery,
    category,
    isLoading,
    error,
    loadRecipes,
    addRecipe
  }
}
