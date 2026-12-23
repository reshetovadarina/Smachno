<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { fetchRecipeById } from '../utils/mealDbApi.js'
import { useRecipes } from '../composables/useRecipes.js'
import { usePortions } from '../composables/usePortions.js'
import { useFavoritesStore } from '../stores/favorites.js'
import RecipeDetails from '../components/RecipeDetails.vue'
import BaseButton from '../components/Base/BaseButton.vue'

const route = useRoute()
const router = useRouter()
const favoritesStore = useFavoritesStore()
const { recipes, myRecipes, removeRecipe } = useRecipes()
const { portions, decreasePortions, increasePortions } = usePortions()

const id = computed(() => String(route.params.id || ''))

const isCustom = computed(
  () =>
    id.value.startsWith('custom-') ||
    (myRecipes.value || []).some((item) => String(item.id) === id.value)
)

const {
  data: apiRecipe,
  isPending,
  error,
  refetch
} = useQuery({
  queryKey: ['recipe', id],
  queryFn: ({ signal }) => fetchRecipeById(id.value, { signal }),
  staleTime: 1000 * 60 * 5,
  enabled: computed(() => Boolean(id.value) && !isCustom.value)
})

const fallbackRecipe = computed(
  () => recipes.value.find((item) => String(item.id) === id.value) || null
)

const currentRecipe = computed(() => apiRecipe.value || fallbackRecipe.value || null)

const handleDeleteRecipe = async (recipeId) => {
  await removeRecipe(recipeId)
  router.push('/')
}
</script>

<template>
  <div v-if="isPending && !fallbackRecipe" class="empty-state-box">
    <h3 class="empty-state-title">Завантажуємо рецепт…</h3>
  </div>

  <div v-else-if="error && !fallbackRecipe" class="empty-state-box">
    <h3 class="empty-state-title">Помилка завантаження рецепта</h3>
    <p class="empty-state-desc">{{ error.message }}</p>
    <BaseButton variant="secondary" label="Спробувати ще раз" @click="refetch()" />
  </div>

  <RecipeDetails
    v-else-if="currentRecipe"
    :recipe="currentRecipe"
    :portions="portions"
    :is-favorite="favoritesStore.isFavorite(currentRecipe.id)"
    @back="router.push('/')"
    @toggle-favorite="favoritesStore.toggleFavorite"
    @decrease-portions="decreasePortions"
    @increase-portions="increasePortions"
    @delete="handleDeleteRecipe"
  />

  <div v-else class="empty-state-box">
    <h3 class="empty-state-title">Рецепт не знайдено</h3>
    <p class="empty-state-desc">Можливо, його було видалено або посилання невірне.</p>
    <BaseButton variant="secondary" label="Повернутися до каталогу" @click="router.push('/')" />
  </div>
</template>
