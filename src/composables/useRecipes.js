import { ref, computed } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { RECIPE_OF_DAY_ID, recipesList } from '../data/recipes.js'
import { CUSTOM_RECIPES_STORAGE_KEY } from '../data/constants.js'
import { validateRecipesArray } from '../utils/validation.js'
import { fetchRecipesFromApi } from '../utils/mealDbApi.js'

export function useRecipes() {
  const customRecipes = ref(validateRecipesArray(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY)))

  const {
    data: apiRecipes,
    isPending: isLoading,
    error: queryError,
    refetch: loadRecipes
  } = useQuery({
    queryKey: ['recipes'],
    queryFn: () => fetchRecipesFromApi('')
  })

  const error = computed(() => queryError.value?.message || null)

  const recipes = computed(() => [
    ...customRecipes.value,
    ...recipesList,
    ...(apiRecipes.value || [])
  ])

  const recipeOfDay = computed(
    () => recipes.value.find((recipe) => recipe.id === RECIPE_OF_DAY_ID) || recipes.value[0] || null
  )

  const addRecipe = (newRecipe) => {
    customRecipes.value.unshift(newRecipe)
    localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(customRecipes.value))
  }

  return {
    recipes,
    recipeOfDay,
    isLoading,
    error,
    loadRecipes,
    addRecipe
  }
}
