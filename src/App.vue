<script setup>
import { ref, computed, watch } from 'vue'
import { VIEW_MODE_STORAGE_KEY, PAGE_STORAGE_KEY } from './data/constants.js'
import { validateViewMode, validateActivePage } from './utils/validation.js'
import AppNavbar from './components/AppNavbar.vue'
import RecipeOfDayBanner from './components/RecipeOfDayBanner.vue'
import RecipeOfDayWidgets from './components/RecipeOfDayWidgets.vue'
import RecipeQuickModal from './components/RecipeQuickModal.vue'
import RecipeGrid from './components/RecipeGrid.vue'
import RecipeList from './components/RecipeList.vue'
import RecipeFilters from './components/RecipeFilters.vue'
import BaseButton from './components/Base/BaseButton.vue'
import RecipeDetails from './components/RecipeDetails.vue'
import AddRecipeForm from './components/AddRecipeForm.vue'

import { useTheme } from './composables/useTheme.js'
import { useRecipes } from './composables/useRecipes.js'
import { useFavorites } from './composables/useFavorites.js'
import { usePortions } from './composables/usePortions.js'
import { useRecipeNavigation } from './composables/useRecipeNavigation.js'

import iconList from './icons/list.svg'
import iconSearch from './icons/search.svg'
import iconGrid from './icons/grid.svg'

const { themeToggle, toggleTheme } = useTheme()
const { favoriteIds, isFavorite, toggleFavorite } = useFavorites()
const { portions, decreasePortions, increasePortions, calculateIngredients } = usePortions()
const activePage = ref(validateActivePage(localStorage.getItem(PAGE_STORAGE_KEY)))

const {
  recipes,
  recipeOfDay,
  loading,
  error,
  searchQuery,
  selectedCategory,
  filteredRecipes,
  resultsCountText,
  loadRecipes,
  addRecipe,
  resetFilters
} = useRecipes({ activePage, isFavorite })

const {
  selectedRecipe,
  openedRecipe,
  openRecipeModal,
  closeRecipeModal,
  openRecipeDetails,
  closeRecipeDetails
} = useRecipeNavigation(recipes, activePage)

const viewMode = ref(validateViewMode(localStorage.getItem(VIEW_MODE_STORAGE_KEY)))

const currentViewComponent = computed(() => (viewMode.value === 'grid' ? RecipeGrid : RecipeList))
const calculatedIngredients = computed(() => calculateIngredients(recipeOfDay.value?.ingredients))
const modalCalculatedIngredients = computed(() =>
  calculateIngredients(selectedRecipe.value?.ingredients)
)

const handleAddRecipe = (newRecipe) => {
  addRecipe(newRecipe)
  activePage.value = 'catalog'
}

watch(viewMode, (newMode) => {
  localStorage.setItem(VIEW_MODE_STORAGE_KEY, newMode)
})
</script>
<template>
  <AppNavbar
    v-model:active-page="activePage"
    :favorites-count="favoriteIds.length"
    :theme-toggle="themeToggle"
    @toggle-theme="toggleTheme"
  />

  <main class="container">
    <AddRecipeForm
      v-if="activePage === 'add'"
      @add-recipe="handleAddRecipe"
      @cancel="activePage = 'catalog'"
    />

    <RecipeDetails
      v-else-if="activePage === 'details' && openedRecipe"
      :recipe="openedRecipe"
      :portions="portions"
      :is-favorite="isFavorite(openedRecipe.id)"
      @back="closeRecipeDetails"
      @toggle-favorite="toggleFavorite"
      @decrease-portions="decreasePortions"
      @increase-portions="increasePortions"
    />

    <template v-else>
      <RecipeOfDayBanner
        v-if="activePage === 'catalog' && recipeOfDay"
        :recipe="recipeOfDay"
        :portions="portions"
      />

      <section>
        <h2 class="catalog-heading">
          {{ activePage === 'favorites' ? 'Обрані рецепти' : 'Каталог рецептів' }}
        </h2>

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

        <div v-if="loading" class="empty-state-box">
          <h3 class="empty-state-title">Завантажуємо рецепти з бази…</h3>
        </div>

        <div v-else-if="error" class="empty-state-box">
          <p class="empty-state-desc">{{ error }}</p>
          <BaseButton variant="secondary" label="Спробувати ще раз" @click="loadRecipes()" />
        </div>

        <component
          :is="currentViewComponent"
          v-if="filteredRecipes.length > 0"
          :recipes="filteredRecipes"
          :favorite-ids="favoriteIds"
          @toggle-favorite="toggleFavorite"
          @select-recipe="openRecipeModal"
        />

        <div v-else-if="!loading && !error" class="empty-state-box">
          <img :src="iconSearch" alt="" class="empty-state-icon" />
          <h3 class="empty-state-title">Нічого не знайдено</h3>
          <p class="empty-state-desc">Спробуйте іншу назву або приберіть фільтр категорії.</p>
          <BaseButton variant="secondary" label="Скинути фільтри" @click="resetFilters" />
        </div>
      </section>

      <RecipeOfDayWidgets
        v-if="activePage === 'catalog' && recipeOfDay"
        :recipe="recipeOfDay"
        :portions="portions"
        :ingredients="calculatedIngredients"
        @decrease-portions="decreasePortions"
        @increase-portions="increasePortions"
      />
    </template>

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

<style scoped>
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
