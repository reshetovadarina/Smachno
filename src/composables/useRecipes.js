import { ref, computed, onMounted } from 'vue'
import { RECIPE_OF_DAY_ID, recipesList } from '../data/recipes.js'
import { CUSTOM_RECIPES_STORAGE_KEY } from '../data/constants.js'
import { validateRecipesArray } from '../utils/validation.js'
import { fetchChickenRecipes } from '../utils/mealDbApi.js'

export function useRecipes() {
  const customRecipes = ref(validateRecipesArray(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY)))
  const apiRecipes = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  const recipes = computed(() => [...customRecipes.value, ...recipesList, ...apiRecipes.value])

  const recipeOfDay = computed(
    () => recipes.value.find((recipe) => recipe.id === RECIPE_OF_DAY_ID) || recipes.value[0] || null
  )

  async function loadRecipes() {
    isLoading.value = true
    error.value = null
    try {
      apiRecipes.value = await fetchChickenRecipes()
    } catch (e) {
      error.value = e.message
    } finally {
      isLoading.value = false
    }
  }

  const addRecipe = (newRecipe) => {
    customRecipes.value.unshift(newRecipe)
    localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(customRecipes.value))
  }

  onMounted(loadRecipes)

  return {
    recipes,
    recipeOfDay,
    isLoading,
    error,
    loadRecipes,
    addRecipe
  }
}
