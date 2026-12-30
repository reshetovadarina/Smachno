import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/vue-query'
import { RECIPE_OF_DAY_ID } from '../data/constants.js'
import { fetchRecipesFromApi, fetchRecipeById } from '../utils/mealDbApi.js'
import { fetchMyRecipes, createMyRecipe, deleteMyRecipe } from '../api/myRecipes.js'
import { useFiltersStore } from '../stores/filters.js'
import { useFavoritesStore } from '../stores/favorites.js'

export function useRecipes() {
  const queryClient = useQueryClient()
  const filtersStore = useFiltersStore()
  const favoritesStore = useFavoritesStore()
  const { debouncedQuery, category } = storeToRefs(filtersStore)

  const { data: myRecipes } = useQuery({
    queryKey: ['my-recipes'],
    queryFn: fetchMyRecipes
  })

  const {
    data: apiRecipes,
    isPending: isLoading,
    isFetching,
    error: queryError,
    refetch: loadRecipes
  } = useQuery({
    queryKey: ['recipes', debouncedQuery, category],
    queryFn: ({ signal }) => fetchRecipesFromApi(debouncedQuery.value, { signal }),
    placeholderData: keepPreviousData
  })

  const { data: recipeOfDayFromApi } = useQuery({
    queryKey: ['recipe', RECIPE_OF_DAY_ID],
    queryFn: ({ signal }) => fetchRecipeById(RECIPE_OF_DAY_ID, { signal }),
    staleTime: 1000 * 60 * 5
  })

  const { mutateAsync: addRecipeMutation, isPending: isAdding } = useMutation({
    mutationFn: createMyRecipe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-recipes'] })
    }
  })

  const { mutateAsync: deleteRecipeMutation, isPending: isDeleting } = useMutation({
    mutationFn: deleteMyRecipe,
    onSuccess: (deletedId) => {
      if (favoritesStore.isFavorite(deletedId)) {
        favoritesStore.toggleFavorite(deletedId)
      }
      queryClient.invalidateQueries({ queryKey: ['my-recipes'] })
    }
  })

  const error = computed(() => queryError.value?.message || null)

  const recipes = computed(() => [
    ...(myRecipes.value || []).map((item) => ({ ...item, isCustom: true })),
    ...(apiRecipes.value || [])
  ])

  const recipeOfDay = computed(() => {
    if (recipeOfDayFromApi.value) {
      return recipeOfDayFromApi.value
    }
    return (apiRecipes.value || [])[0] || (myRecipes.value || [])[0] || null
  })

  const addRecipe = (newRecipe) => addRecipeMutation(newRecipe)
  const removeRecipe = (recipeId) => deleteRecipeMutation(recipeId)

  return {
    recipes,
    myRecipes,
    recipeOfDay,
    isLoading,
    isFetching,
    isAdding,
    isDeleting,
    error,
    loadRecipes,
    addRecipe,
    removeRecipe
  }
}
