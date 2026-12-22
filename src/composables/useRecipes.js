import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { RECIPE_OF_DAY_ID, recipesList } from '../data/recipes.js'
import { fetchRecipesFromApi } from '../utils/mealDbApi.js'
import { fetchMyRecipes, createMyRecipe, deleteMyRecipe } from '../api/myRecipes.js'
import { useFiltersStore } from '../stores/filters.js'

export function useRecipes() {
  const queryClient = useQueryClient()
  const filtersStore = useFiltersStore()
  const { debouncedQuery, category } = storeToRefs(filtersStore)

  const { data: myRecipes } = useQuery({
    queryKey: ['my-recipes'],
    queryFn: fetchMyRecipes
  })

  const {
    data: apiRecipes,
    isPending: isLoading,
    error: queryError,
    refetch: loadRecipes
  } = useQuery({
    queryKey: ['recipes', debouncedQuery, category],
    queryFn: ({ signal }) => fetchRecipesFromApi(debouncedQuery.value, { signal })
  })

  const { mutateAsync: addRecipeMutation, isPending: isAdding } = useMutation({
    mutationFn: createMyRecipe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-recipes'] })
    }
  })

  const { mutateAsync: deleteRecipeMutation, isPending: isDeleting } = useMutation({
    mutationFn: deleteMyRecipe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-recipes'] })
    }
  })

  const error = computed(() => queryError.value?.message || null)

  const recipes = computed(() => [
    ...(myRecipes.value || []),
    ...recipesList,
    ...(apiRecipes.value || [])
  ])

  const recipeOfDay = computed(
    () => recipes.value.find((recipe) => recipe.id === RECIPE_OF_DAY_ID) || recipes.value[0] || null
  )

  const addRecipe = (newRecipe) => addRecipeMutation(newRecipe)
  const removeRecipe = (recipeId) => deleteRecipeMutation(recipeId)

  return {
    recipes,
    myRecipes,
    recipeOfDay,
    isLoading,
    isAdding,
    isDeleting,
    error,
    loadRecipes,
    addRecipe,
    removeRecipe
  }
}
