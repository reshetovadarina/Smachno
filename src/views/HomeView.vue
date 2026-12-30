<script setup>
import { ref, computed, watch } from 'vue'
import { VIEW_MODE_STORAGE_KEY } from '../data/constants.js'
import { validateViewMode } from '../utils/validation.js'
import { useRecipes } from '../composables/useRecipes.js'
import { useRecipeFilters } from '../composables/useRecipeFilters.js'
import { useRecipeNavigation } from '../composables/useRecipeNavigation.js'
import { useFavoritesStore } from '../stores/favorites.js'
import { usePortionsStore } from '../stores/portions.js'

import RecipeOfDayBanner from '../components/RecipeOfDayBanner.vue'
import RecipeFilters from '../components/RecipeFilters.vue'
import RecipeGrid from '../components/RecipeGrid.vue'
import RecipeList from '../components/RecipeList.vue'
import BaseButton from '../components/Base/BaseButton.vue'
import AppLoader from '../components/Base/AppLoader.vue'

import iconGrid from '../icons/grid.svg'
import iconList from '../icons/list.svg'
import iconSearch from '../icons/search.svg'

const favoritesStore = useFavoritesStore()
const portionsStore = usePortionsStore()
const { openRecipePage } = useRecipeNavigation()
const { recipes, recipeOfDay, isLoading, isFetching, error, loadRecipes } = useRecipes()

const viewMode = ref(validateViewMode(localStorage.getItem(VIEW_MODE_STORAGE_KEY)))
const currentViewComponent = computed(() => (viewMode.value === 'grid' ? RecipeGrid : RecipeList))

const {
  query: searchQuery,
  category: selectedCategory,
  filteredRecipes,
  resultsCountText,
  resetFilters
} = useRecipeFilters(recipes, {
  activePage: 'catalog',
  isFavorite: favoritesStore.isFavorite
})

watch(viewMode, (newMode) => {
  localStorage.setItem(VIEW_MODE_STORAGE_KEY, newMode)
})
</script>

<template>
  <div>
    <RecipeOfDayBanner
      v-if="recipeOfDay"
      :recipe="recipeOfDay"
      :portions="portionsStore.portions"
      @select-recipe="openRecipePage"
    />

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
            <img :src="iconGrid" alt="" aria-hidden="true" class="view-mode-icon" />
          </button>

          <button
            type="button"
            class="view-mode-btn"
            :class="{ 'is-active': viewMode === 'list' }"
            aria-label="Список"
            @click="viewMode = 'list'"
          >
            <img :src="iconList" alt="" aria-hidden="true" class="view-mode-icon" />
          </button>
        </div>
      </div>

      <p class="results-count-text">{{ resultsCountText }}</p>

      <AppLoader v-if="isFetching && !isLoading" compact label="Оновлюємо список…" />

      <AppLoader v-if="isLoading" label="Завантажуємо рецепти…" />

      <div v-else-if="error" class="empty-state-box">
        <h3 class="empty-state-title">Не вдалося завантажити рецепти</h3>
        <p class="empty-state-desc">{{ error }}</p>
        <BaseButton variant="secondary" label="Спробувати ще раз" @click="loadRecipes" />
      </div>

      <div v-else-if="!filteredRecipes.length" class="empty-state-box">
        <img :src="iconSearch" alt="" aria-hidden="true" class="empty-state-icon" />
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
      />
    </section>
  </div>
</template>

<style scoped>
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

.catalog-controls-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.catalog-filters-grow {
  flex: 1;
}

@media (max-width: 640px) {
  .catalog-controls-bar {
    flex-wrap: wrap;
    gap: 10px;
  }

  .catalog-filters-grow {
    width: 100%;
    flex: 1 1 100%;
  }
}
</style>
