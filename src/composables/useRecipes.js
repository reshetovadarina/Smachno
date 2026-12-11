import { reactive, computed } from 'vue'
import { RECIPE_OF_DAY_ID, recipesList } from '../data/recipes.js'
import { CUSTOM_RECIPES_STORAGE_KEY } from '../data/constants.js'
import { validateRecipesArray } from '../utils/validation.js'

export function useRecipes() {
  const savedCustomRecipes = validateRecipesArray(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY))

  const recipes = reactive([...savedCustomRecipes, ...recipesList])

  const recipeOfDay = computed(() => recipes.find((recipe) => recipe.id === RECIPE_OF_DAY_ID))

  const addRecipe = (newRecipe) => {
    recipes.unshift(newRecipe)

    const customOnly = recipes.filter((item) => !recipesList.some((base) => base.id === item.id))
    localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(customOnly))
  }

  return {
    recipes,
    recipeOfDay,
    addRecipe
  }
}
