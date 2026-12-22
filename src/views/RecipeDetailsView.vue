<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { fetchRecipeById } from '../utils/mealDbApi.js'
import { useFavoritesStore } from '../stores/favorites.js'
import RecipeDetails from '../components/RecipeDetails.vue'
import BaseButton from '../components/Base/BaseButton.vue'

defineOptions({
  inheritAttrs: false
})

const props = defineProps({
  recipes: { type: Array, required: true },
  portions: { type: Number, required: true },
  decreasePortions: { type: Function, required: true },
  increasePortions: { type: Function, required: true },
  removeRecipe: { type: Function, default: null }
})

const route = useRoute()
const router = useRouter()
const favoritesStore = useFavoritesStore()

const id = computed(() => String(route.params.id || ''))

const {
  data: apiRecipe,
  isPending,
  error,
  refetch
} = useQuery({
  queryKey: ['recipe', id],
  queryFn: ({ signal }) => fetchRecipeById(id.value, { signal }),
  staleTime: 1000 * 60 * 5,
  enabled: computed(() => Boolean(id.value))
})

const fallbackRecipe = computed(
  () => props.recipes.find((item) => String(item.id) === id.value) || null
)

const currentRecipe = computed(() => apiRecipe.value || fallbackRecipe.value || null)

const handleDeleteRecipe = async (recipeId) => {
  if (!props.removeRecipe) return
  await props.removeRecipe(recipeId)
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
