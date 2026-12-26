import { useRouter } from 'vue-router'

export function useRecipeNavigation() {
  const router = useRouter()

  const openRecipePage = (recipe) => {
    if (!recipe) return
    router.push(`/recipe/${recipe.id}`)
  }

  return { openRecipePage }
}
