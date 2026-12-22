<script setup>
import { computed } from 'vue'
import { useRecipeFilters } from '../composables/useRecipeFilters.js'
import { useFavoritesStore } from '../stores/favorites.js'
import RecipeFilters from '../components/RecipeFilters.vue'
import RecipeGrid from '../components/RecipeGrid.vue'
import BaseButton from '../components/Base/BaseButton.vue'
import iconSearch from '../icons/search.svg'

defineOptions({
  inheritAttrs: false
})

const props = defineProps({
  recipes: { type: Array, required: true },
  openRecipeModal: { type: Function, required: true }
})

const favoritesStore = useFavoritesStore()

const {
  query: searchQuery,
  category: selectedCategory,
  filteredRecipes,
  resultsCountText
} = useRecipeFilters(
  computed(() => props.recipes),
  {
    activePage: 'favorites',
    isFavorite: favoritesStore.isFavorite
  }
)
</script>

<template>
  <section>
    <h2 class="catalog-heading">Обрані рецепти</h2>

    <div class="catalog-controls-bar">
      <div class="catalog-filters-grow">
        <RecipeFilters
          v-model:search-query="searchQuery"
          v-model:selected-category="selectedCategory"
        />
      </div>
    </div>

    <p class="results-count-text">{{ resultsCountText }}</p>

    <RecipeGrid
      v-if="filteredRecipes.length > 0"
      :recipes="filteredRecipes"
      :favorite-ids="favoritesStore.favoriteIds"
      @toggle-favorite="favoritesStore.toggleFavorite"
      @select-recipe="openRecipeModal"
    />

    <div v-else class="empty-state-box">
      <img :src="iconSearch" alt="" class="empty-state-icon" />
      <h3 class="empty-state-title">В обраному поки порожньо</h3>
      <p class="empty-state-desc">
        Натисніть на сердечко біля рецепта в каталозі, щоб зберегти його тут.
      </p>
      <BaseButton variant="secondary" label="Перейти до каталогу" @click="$router.push('/')" />
    </div>
  </section>
</template>
