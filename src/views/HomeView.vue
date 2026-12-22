<script setup>
import { ref, computed, watch } from 'vue'
import { VIEW_MODE_STORAGE_KEY } from '../data/constants.js'
import { validateViewMode } from '../utils/validation.js'
import { useRecipeFilters } from '../composables/useRecipeFilters.js'
import { useFavoritesStore } from '../stores/favorites.js'

import RecipeOfDayBanner from '../components/RecipeOfDayBanner.vue'
import RecipeOfDayWidgets from '../components/RecipeOfDayWidgets.vue'
import RecipeFilters from '../components/RecipeFilters.vue'
import RecipeGrid from '../components/RecipeGrid.vue'
import RecipeList from '../components/RecipeList.vue'
import BaseButton from '../components/Base/BaseButton.vue'

import iconGrid from '../icons/grid.svg'
import iconList from '../icons/list.svg'
import iconSearch from '../icons/search.svg'

defineOptions({
  inheritAttrs: false
})

const props = defineProps({
  recipes: { type: Array, required: true },
  recipeOfDay: { type: Object, default: null },
  isLoading: { type: Boolean, default: false },
  error: { type: String, default: null },
  loadRecipes: { type: Function, required: true },
  portions: { type: Number, required: true },
  decreasePortions: { type: Function, required: true },
  increasePortions: { type: Function, required: true },
  calculateIngredients: { type: Function, required: true },
  openRecipeModal: { type: Function, required: true }
})

const favoritesStore = useFavoritesStore()

const viewMode = ref(validateViewMode(localStorage.getItem(VIEW_MODE_STORAGE_KEY)))
const currentViewComponent = computed(() => (viewMode.value === 'grid' ? RecipeGrid : RecipeList))

const {
  query: searchQuery,
  category: selectedCategory,
  filteredRecipes,
  resultsCountText,
  resetFilters
} = useRecipeFilters(
  computed(() => props.recipes),
  {
    activePage: 'catalog',
    isFavorite: favoritesStore.isFavorite
  }
)

const calculatedIngredients = computed(() =>
  props.calculateIngredients(props.recipeOfDay?.ingredients)
)

watch(viewMode, (newMode) => {
  localStorage.setItem(VIEW_MODE_STORAGE_KEY, newMode)
})
</script>
<template>
  <div>
    <RecipeOfDayBanner v-if="recipeOfDay" :recipe="recipeOfDay" :portions="portions" />

    <section>
      <h2 class="catalog-heading">Каталог рецептів</h2>

      <div class="catalog-controls-bar">
        <div class="catalog-filters-grow">
          <RecipeFilters
            v-model:search-query="searchQuery"
            v-model:selected-category="selectedCategory"
          />
        </div>

        <div class="view-mode-switcher" role="group" aria-label="Вигляд списку">
          <button
            type="button"
            class="view-mode-btn"
            :class="{ 'is-active': viewMode === 'grid' }"
            aria-label="Сітка"
            @click="viewMode = 'grid'"
          >
            <img :src="iconGrid" alt="" class="view-mode-icon" />
          </button>

          <button
            type="button"
            class="view-mode-btn"
            :class="{ 'is-active': viewMode === 'list' }"
            aria-label="Список"
            @click="viewMode = 'list'"
          >
            <img :src="iconList" alt="" class="view-mode-icon" />
          </button>
        </div>
      </div>

      <p class="results-count-text">{{ resultsCountText }}</p>

      <div v-if="isLoading" class="empty-state-box">
        <h3 class="empty-state-title">Завантажуємо рецепти…</h3>
      </div>

      <div v-else-if="error" class="empty-state-box">
        <h3 class="empty-state-title">Не вдалося завантажити рецепти</h3>
        <p class="empty-state-desc">{{ error }}</p>
        <BaseButton variant="secondary" label="Спробувати ще раз" @click="loadRecipes" />
      </div>

      <div v-else-if="!filteredRecipes.length" class="empty-state-box">
        <img :src="iconSearch" alt="" class="empty-state-icon" />
        <h3 class="empty-state-title">Нічого не знайдено</h3>
        <p class="empty-state-desc">Спробуйте іншу назву або приберіть фільтр категорії.</p>
        <BaseButton variant="secondary" label="Скинути фільтри" @click="resetFilters" />
      </div>

      <component
        :is="currentViewComponent"
        v-else
        :recipes="filteredRecipes"
        :favorite-ids="favoritesStore.favoriteIds"
        @toggle-favorite="favoritesStore.toggleFavorite"
        @select-recipe="openRecipeModal"
      />
    </section>

    <RecipeOfDayWidgets
      v-if="recipeOfDay"
      :recipe="recipeOfDay"
      :portions="portions"
      :ingredients="calculatedIngredients"
      @decrease-portions="decreasePortions"
      @increase-portions="increasePortions"
    />
  </div>
</template>
