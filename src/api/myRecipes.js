import { CUSTOM_RECIPES_STORAGE_KEY } from '../data/constants.js'
import { validateRecipesArray } from '../utils/validation.js'

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchMyRecipes() {
  await delay()
  return validateRecipesArray(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY))
}

export async function createMyRecipe(newRecipe) {
  await delay()
  const current = validateRecipesArray(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY))
  const recipeWithFlag = {
    ...newRecipe,
    isCustom: true
  }
  const updated = [recipeWithFlag, ...current]
  localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(updated))
  return recipeWithFlag
}

export async function deleteMyRecipe(recipeId) {
  await delay()
  const current = validateRecipesArray(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY))
  const updated = current.filter((item) => String(item.id) !== String(recipeId))
  localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(updated))
  return recipeId
}
