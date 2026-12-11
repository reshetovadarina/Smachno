import { ref, watch } from 'vue'
import { FAVORITES_STORAGE_KEY } from '../data/constants.js'
import { validateFavoritesIds } from '../utils/validation.js'

export function useFavorites() {
  const favoriteIds = ref(validateFavoritesIds(localStorage.getItem(FAVORITES_STORAGE_KEY)))

  const isFavorite = (recipeId) => {
    return favoriteIds.value.includes(recipeId)
  }

  const toggleFavorite = (recipeId) => {
    const index = favoriteIds.value.indexOf(recipeId)
    if (index === -1) {
      favoriteIds.value.push(recipeId)
    } else {
      favoriteIds.value.splice(index, 1)
    }
  }

  watch(
    favoriteIds,
    (newIds) => {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(newIds))
    },
    { deep: true }
  )

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite
  }
}
