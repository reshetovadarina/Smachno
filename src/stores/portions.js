import { ref } from 'vue'
import { defineStore } from 'pinia'
import { DEFAULT_PORTIONS } from '../data/constants.js'

export const usePortionsStore = defineStore('portions', () => {
  const portions = ref(DEFAULT_PORTIONS || 2)

  const decreasePortions = () => {
    if (portions.value > 1) {
      portions.value -= 1
    }
  }

  const increasePortions = () => {
    if (portions.value < 20) {
      portions.value += 1
    }
  }

  const resetPortions = () => {
    portions.value = DEFAULT_PORTIONS || 2
  }

  const calculateIngredients = (ingredients = [], basePortions = DEFAULT_PORTIONS || 2) => {
    if (!Array.isArray(ingredients)) return []
    const ratio = portions.value / basePortions

    return ingredients.map((item) => {
      if (typeof item === 'string') return item
      if (!item || typeof item !== 'object') return item

      const rawAmount = Number(item.amount)
      if (!Number.isFinite(rawAmount) || rawAmount <= 0) {
        return { ...item }
      }

      const scaled = Math.round(rawAmount * ratio * 100) / 100
      return {
        ...item,
        amount: scaled
      }
    })
  }

  return {
    portions,
    decreasePortions,
    increasePortions,
    resetPortions,
    calculateIngredients
  }
})
