import { ref, watch } from 'vue'
import { PAGE_STORAGE_KEY, OPENED_RECIPE_STORAGE_KEY } from '../data/constants.js'
import { validateActivePage } from '../utils/validation.js'

export function useRecipeNavigation(recipes, externalActivePage) {
  const activePage =
    externalActivePage || ref(validateActivePage(localStorage.getItem(PAGE_STORAGE_KEY)))
  const selectedRecipe = ref(null)
  const openedRecipe = ref(null)

  const savedOpenedId = localStorage.getItem(OPENED_RECIPE_STORAGE_KEY)

  watch(
    recipes,
    (list) => {
      if (savedOpenedId && !openedRecipe.value && list.length > 0) {
        const found = list.find((item) => String(item.id) === String(savedOpenedId))
        if (found) {
          openedRecipe.value = found
        }
      }
    },
    { immediate: true }
  )

  const openRecipeModal = (recipe) => {
    selectedRecipe.value = recipe
  }

  const closeRecipeModal = () => {
    selectedRecipe.value = null
  }

  const openRecipeDetails = (recipe) => {
    if (!recipe) return
    openedRecipe.value = recipe
    selectedRecipe.value = null
    activePage.value = 'details'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeRecipeDetails = () => {
    openedRecipe.value = null
    activePage.value = 'catalog'
  }

  watch(activePage, (newPage) => {
    localStorage.setItem(PAGE_STORAGE_KEY, newPage)
  })

  watch(openedRecipe, (newRecipe) => {
    if (newRecipe) {
      localStorage.setItem(OPENED_RECIPE_STORAGE_KEY, String(newRecipe.id))
    } else {
      localStorage.removeItem(OPENED_RECIPE_STORAGE_KEY)
    }
  })

  return {
    activePage,
    selectedRecipe,
    openedRecipe,
    openRecipeModal,
    closeRecipeModal,
    openRecipeDetails,
    closeRecipeDetails
  }
}
