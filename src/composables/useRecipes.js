import { ref, computed, watch, onUnmounted } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { RECIPE_OF_DAY_ID, recipesList } from '../data/recipes.js'
import { fetchRecipesFromApi } from '../utils/mealDbApi.js'
import { fetchMyRecipes, createMyRecipe, deleteMyRecipe } from '../api/myRecipes.js'

export function useRecipes() {
  const queryClient = useQueryClient()

  const query = ref('')
  const debouncedQuery = ref('')
  const category = ref('')

  let debounceTimer = null
  watch(query, (newVal) => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      debouncedQuery.value = newVal.trim()
    }, 400)
  })

  onUnmounted(() => {
    clearTimeout(debounceTimer)
  })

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

  const filteredRecipes = computed(() => {
    const search = debouncedQuery.value.toLowerCase()
    return recipes.value.filter((recipe) => {
      const matchesSearch = !search || recipe.title.toLowerCase().includes(search)
      const matchesCategory = !category.value || recipe.category === category.value
      return matchesSearch && matchesCategory
    })
  })

  const recipeOfDay = computed(
    () => recipes.value.find((recipe) => recipe.id === RECIPE_OF_DAY_ID) || recipes.value[0] || null
  )

  const addRecipe = (newRecipe) => addRecipeMutation(newRecipe)
  const removeRecipe = (recipeId) => deleteRecipeMutation(recipeId)

  return {
    recipes,
    myRecipes,
    filteredRecipes,
    recipeOfDay,
    query,
    debouncedQuery,
    category,
    isLoading,
    isAdding,
    isDeleting,
    error,
    loadRecipes,
    addRecipe,
    removeRecipe
  }
}
