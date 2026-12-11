import { DEFAULT_PORTIONS } from '../data/constants.js'

export const validateRecipeForm = ({ title, cookingTime, ingredients }) => {
  const errors = {
    title: '',
    cookingTime: '',
    ingredients: ''
  }

  if (!String(title).trim()) {
    errors.title = 'Вкажіть назву рецепта'
  }

  const time = Number(cookingTime)
  if (!time || time <= 0) {
    errors.cookingTime = 'Час має бути більшим за нуль'
  }

  const filledIngredients = (ingredients || []).filter((item) => String(item.name).trim() !== '')

  if (filledIngredients.length === 0) {
    errors.ingredients = 'Додайте хоча б один інгредієнт'
  }

  const isValid = !errors.title && !errors.cookingTime && !errors.ingredients

  return {
    errors,
    isValid,
    filledIngredients
  }
}

export const validatePortions = (rawValue) => {
  const parsed = Number(rawValue)
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : DEFAULT_PORTIONS
}

export const validateViewMode = (rawMode) => {
  return rawMode === 'list' ? 'list' : 'grid'
}

export const validateActivePage = (rawPage) => {
  const allowedPages = ['catalog', 'favorites', 'add', 'details']
  return allowedPages.includes(rawPage) ? rawPage : 'catalog'
}

export const validateFavoritesIds = (rawJson) => {
  try {
    if (!rawJson) return []
    const parsed = JSON.parse(rawJson)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const validateRecipesArray = (rawJson) => {
  try {
    if (!rawJson) return []
    const parsed = JSON.parse(rawJson)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const validateRecipeDraft = (rawJson) => {
  try {
    if (!rawJson) return {}
    const parsed = JSON.parse(rawJson)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}
