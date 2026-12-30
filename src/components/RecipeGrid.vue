<script setup>
import RecipeCard from './RecipeCard.vue'

defineProps({
  recipes: {
    type: Array,
    required: true
  },
  favoriteIds: {
    type: Array,
    default: () => []
  }
})

defineEmits(['toggle-favorite'])
</script>

<template>
  <div class="recipes-grid">
    <RecipeCard
      v-for="recipe in recipes"
      :key="recipe.id"
      :recipe="recipe"
      :is-favorite="favoriteIds.some((id) => String(id) === String(recipe.id))"
      @toggle-favorite="$emit('toggle-favorite', $event)"
    />
  </div>
</template>
<style scoped>
.recipes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
  width: 100%;
}

@media (max-width: 1024px) {
  .recipes-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .recipes-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
