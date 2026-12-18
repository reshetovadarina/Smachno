<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { fetchRecipeById } from '../utils/mealDbApi.js'
import RecipeDetails from '../components/RecipeDetails.vue'
import BaseButton from '../components/Base/BaseButton.vue'

defineOptions({
  inheritAttrs: false
})

const props = defineProps({
  recipes: { type: Array, required: true },
  portions: { type: Number, required: true },
  isFavorite: { type: Function, required: true },
  toggleFavorite: { type: Function, required: true },
  decreasePortions: { type: Function, required: true },
  increasePortions: { type: Function, required: true }
})

const route = useRoute()
const router = useRouter()

const recipeId = computed(() => String(route.params.id || ''))

const existingRecipe = computed(
  () => props.recipes.find((item) => String(item.id) === recipeId.value) || null
)

const {
  data: fetchedRecipe,
  isPending,
  error: fetchError,
  refetch
} = useQuery({
  queryKey: ['recipe', recipeId],
  queryFn: () => fetchRecipeById(recipeId.value),
  enabled: computed(() => Boolean(recipeId.value) && !existingRecipe.value)
})

const currentRecipe = computed(() => existingRecipe.value || fetchedRecipe.value || null)
const isFetching = computed(() => !existingRecipe.value && isPending.value)
</script>

<template>
  <div v-if="isFetching" class="empty-state-box">
    <h3 class="empty-state-title">Завантажуємо рецепт…</h3>
  </div>

  <div v-else-if="fetchError" class="empty-state-box">
    <h3 class="empty-state-title">Помилка завантаження рецепта</h3>
    <p class="empty-state-desc">{{ fetchError.message }}</p>
    <BaseButton variant="secondary" label="Спробувати ще раз" @click="refetch()" />
  </div>

  <RecipeDetails
    v-else-if="currentRecipe"
    :recipe="currentRecipe"
    :portions="portions"
    :is-favorite="isFavorite(currentRecipe.id)"
    @back="router.push('/')"
    @toggle-favorite="toggleFavorite"
    @decrease-portions="decreasePortions"
    @increase-portions="increasePortions"
  />

  <div v-else class="empty-state-box">
    <h3 class="empty-state-title">Рецепт не знайдено</h3>
    <p class="empty-state-desc">Можливо, його було видалено або посилання невірне.</p>
    <BaseButton variant="secondary" label="Повернутися до каталогу" @click="router.push('/')" />
  </div>
</template>
