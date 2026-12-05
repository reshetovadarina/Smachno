<script setup>
import RecipeListItem from './RecipeListItem.vue'

defineProps({
  recipes: {
    type: Array,
    required: true
  },
  favoriteIds: {
    type: Array,
    required: true
  }
})

defineEmits(['toggle-favorite', 'select-recipe'])
</script>
<template>
  <div class="recipes-list">
    <RecipeListItem
      v-for="recipe in recipes"
      :key="recipe.id"
      :recipe="recipe"
      :is-favorite="favoriteIds.includes(recipe.id)"
      @toggle-favorite="$emit('toggle-favorite', $event)"
      @click="$emit('select-recipe', recipe)"
    />
  </div>
</template>

<style scoped>
.recipes-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
}
</style>
