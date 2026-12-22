import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { FAVORITES_STORAGE_KEY } from '../data/constants.js'

const loadInitialFavorites = () => {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  const favoriteIds = ref(loadInitialFavorites())

  const favoritesCount = computed(() => favoriteIds.value.length)

  const isFavorite = (recipeId) => favoriteIds.value.some((id) => String(id) === String(recipeId))

  const toggleFavorite = (recipeId) => {
    const strId = String(recipeId)
    const exists = favoriteIds.value.some((id) => String(id) === strId)

    if (exists) {
      favoriteIds.value = favoriteIds.value.filter((id) => String(id) !== strId)
    } else {
      favoriteIds.value.push(recipeId)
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
    favoritesCount,
    isFavorite,
    toggleFavorite
  }
})
