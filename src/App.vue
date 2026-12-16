<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import AppNavbar from './components/AppNavbar.vue'
import RecipeQuickModal from './components/RecipeQuickModal.vue'

import { useTheme } from './composables/useTheme.js'
import { useRecipes } from './composables/useRecipes.js'
import { useFavorites } from './composables/useFavorites.js'
import { usePortions } from './composables/usePortions.js'

const router = useRouter()
const { themeToggle, toggleTheme } = useTheme()
const { recipes, recipeOfDay, isLoading, error, loadRecipes, addRecipe } = useRecipes()
const { favoriteIds, isFavorite, toggleFavorite } = useFavorites()
const { portions, decreasePortions, increasePortions, calculateIngredients } = usePortions()

const selectedRecipe = ref(null)

const modalCalculatedIngredients = computed(() =>
  calculateIngredients(selectedRecipe.value?.ingredients)
)

const openRecipeModal = (recipe) => {
  selectedRecipe.value = recipe
}

const closeRecipeModal = () => {
  selectedRecipe.value = null
}

const openRecipeDetails = (recipe) => {
  if (!recipe) return
  selectedRecipe.value = null
  router.push(`/recipe/${recipe.id}`)
}
</script>

<template>
  <AppNavbar
    :favorites-count="favoriteIds.length"
    :theme-toggle="themeToggle"
    @toggle-theme="toggleTheme"
  />

  <main class="container">
    <RouterView
      :recipes="recipes"
      :recipe-of-day="recipeOfDay"
      :is-loading="isLoading"
      :error="error"
      :load-recipes="loadRecipes"
      :add-recipe="addRecipe"
      :favorite-ids="favoriteIds"
      :is-favorite="isFavorite"
      :toggle-favorite="toggleFavorite"
      :portions="portions"
      :decrease-portions="decreasePortions"
      :increase-portions="increasePortions"
      :calculate-ingredients="calculateIngredients"
      :open-recipe-modal="openRecipeModal"
    />

    <RecipeQuickModal
      v-if="selectedRecipe"
      :recipe="selectedRecipe"
      :portions="portions"
      :is-favorite="isFavorite(selectedRecipe.id)"
      :calculated-ingredients="modalCalculatedIngredients"
      @close="closeRecipeModal"
      @open-details="openRecipeDetails"
      @toggle-favorite="toggleFavorite"
    />
  </main>
</template>

<style>
.catalog-heading {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 24px;
  text-align: left;
}

.results-count-text {
  font-family: var(--font-text);
  font-size: 14px;
  font-weight: 400;
  color: var(--text-muted);
  margin-top: 12px;
  margin-bottom: 28px;
}

.catalog-controls-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.catalog-filters-grow {
  flex: 1;
}

.view-mode-switcher {
  display: inline-flex;
  align-items: center;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 4px;
  gap: 4px;
  flex-shrink: 0;
}

.view-mode-btn {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s;
}

.view-mode-btn.is-active {
  background-color: var(--accent-soft);
}

.view-mode-icon {
  width: 18px;
  height: 18px;
  opacity: 0.65;
  filter: var(--icon-filter);
}

.view-mode-btn.is-active .view-mode-icon {
  opacity: 1;
  filter: invert(39%) sepia(83%) saturate(2258%) hue-rotate(340deg) brightness(94%) contrast(92%);
}

.empty-state-box {
  width: 100%;
  padding: 64px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.empty-state-icon {
  width: 44px;
  height: 44px;
  padding: 10px;
  border-radius: 50%;
  background-color: var(--accent-soft);
  margin-bottom: 4px;
  filter: var(--icon-filter);
}

.empty-state-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
}

.empty-state-desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 8px;
}
</style>
