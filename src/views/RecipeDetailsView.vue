<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import RecipeDetails from '../components/RecipeDetails.vue'
import BaseButton from '../components/Base/BaseButton.vue'

const props = defineProps({
  recipes: { type: Array, required: true },
  isLoading: { type: Boolean, default: false },
  portions: { type: Number, required: true },
  isFavorite: { type: Function, required: true },
  toggleFavorite: { type: Function, required: true },
  decreasePortions: { type: Function, required: true },
  increasePortions: { type: Function, required: true }
})

const route = useRoute()

const currentRecipe = computed(
  () => props.recipes.find((item) => String(item.id) === String(route.params.id)) || null
)
</script>

<template>
  <div v-if="isLoading" class="empty-state-box">
    <h3 class="empty-state-title">Завантажуємо рецепт…</h3>
  </div>

  <RecipeDetails
    v-else-if="currentRecipe"
    :recipe="currentRecipe"
    :portions="portions"
    :is-favorite="isFavorite(currentRecipe.id)"
    @back="$router.push('/')"
    @toggle-favorite="toggleFavorite"
    @decrease-portions="decreasePortions"
    @increase-portions="increasePortions"
  />

  <div v-else class="empty-state-box">
    <h3 class="empty-state-title">Рецепт не знайдено</h3>
    <p class="empty-state-desc">Можливо, його було видалено або посилання невірне.</p>
    <BaseButton variant="secondary" label="Повернутися до каталогу" @click="$router.push('/')" />
  </div>
</template>
