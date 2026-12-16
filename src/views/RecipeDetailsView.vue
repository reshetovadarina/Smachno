<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fetchRecipeById } from '../utils/mealDbApi.js'
import RecipeDetails from '../components/RecipeDetails.vue'
import BaseButton from '../components/Base/BaseButton.vue'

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

const currentRecipe = ref(null)
const isFetching = ref(false)
const fetchError = ref(null)

async function loadRecipeByRouteId() {
  const id = route.params.id
  if (!id) {
    currentRecipe.value = null
    return
  }

  const existing = props.recipes.find((item) => String(item.id) === String(id))
  if (existing) {
    currentRecipe.value = existing
    fetchError.value = null
    return
  }

  isFetching.value = true
  fetchError.value = null
  try {
    currentRecipe.value = await fetchRecipeById(id)
  } catch (e) {
    fetchError.value = e.message
    currentRecipe.value = null
  } finally {
    isFetching.value = false
  }
}

watch(
  () => [route.params.id, props.recipes.length],
  () => {
    loadRecipeByRouteId()
  },
  { immediate: true }
)
</script>

<template>
  <div v-if="isFetching" class="empty-state-box">
    <h3 class="empty-state-title">Завантажуємо рецепт…</h3>
  </div>

  <div v-else-if="fetchError" class="empty-state-box">
    <h3 class="empty-state-title">Помилка завантаження рецепта</h3>
    <p class="empty-state-desc">{{ fetchError }}</p>
    <BaseButton variant="secondary" label="Спробувати ще раз" @click="loadRecipeByRouteId" />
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
