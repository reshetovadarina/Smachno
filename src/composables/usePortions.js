import { ref, watch } from 'vue'
import { PORTIONS_STORAGE_KEY } from '../data/constants.js'
import { validatePortions } from '../data/validation.js'

export function usePortions() {
  const portions = ref(validatePortions(localStorage.getItem(PORTIONS_STORAGE_KEY)))

  const decreasePortions = () => {
    if (portions.value > 1) {
      portions.value -= 1
    }
  }

  const increasePortions = () => {
    portions.value += 1
  }

  const calculateIngredients = (ingredients = []) =>
    ingredients.map((ingredient) => ({
      ...ingredient,
      totalAmount: Number((ingredient.amountPerPortion * portions.value).toFixed(2))
    }))

  watch(portions, (newVal) => {
    localStorage.setItem(PORTIONS_STORAGE_KEY, String(newVal))
  })

  return {
    portions,
    decreasePortions,
    increasePortions,
    calculateIngredients
  }
}
