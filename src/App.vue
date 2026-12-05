<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import RecipeGrid from './components/RecipeGrid.vue'
import RecipeList from './components/RecipeList.vue'
import RecipeFilters from './components/RecipeFilters.vue'
import CookingTimer from './components/CookingTimer.vue'
import BaseButton from './components/Base/BaseButton.vue'
import BaseModal from './components/Base/BaseModal.vue'
import RecipeDetails from './components/RecipeDetails.vue'
import AddRecipeForm from './components/AddRecipeForm.vue'

import iconChefHat from './icons/chef-hat.svg'
import iconLeaf from './icons/leaf.svg'
import iconClock from './icons/clock.svg'
import iconList from './icons/list.svg'
import iconSearch from './icons/search.svg'
import iconSun from './icons/sun.svg'
import iconMoon from './icons/moon.svg'
import iconHeart from './icons/heart.svg'
import iconGrid from './icons/grid.svg'

import { RECIPE_OF_DAY_ID, recipesList } from './data/recipes.js'

const THEME_STORAGE_KEY = 'smachno-theme'
const PORTIONS_STORAGE_KEY = 'smachno-portions'
const FAVORITES_STORAGE_KEY = 'smachno-favorites'
const VIEW_MODE_STORAGE_KEY = 'smachno-view-mode'
const PAGE_STORAGE_KEY = 'smachno-active-page'
const CUSTOM_RECIPES_STORAGE_KEY = 'smachno-custom-recipes'

const savedPage = localStorage.getItem(PAGE_STORAGE_KEY)
const isDark = ref(localStorage.getItem(THEME_STORAGE_KEY) === 'dark')
const savedViewMode = localStorage.getItem(VIEW_MODE_STORAGE_KEY)
const viewMode = ref(savedViewMode === 'list' ? 'list' : 'grid')
const searchQuery = ref('')
const selectedCategory = ref('')
const favoriteIds = ref([])
const showTimer = ref(true)
const selectedRecipe = ref(null)
const activePage = ref(['catalog', 'favorites', 'add'].includes(savedPage) ? savedPage : 'catalog')
const openedRecipe = ref(null)

const savedPortions = Number(localStorage.getItem(PORTIONS_STORAGE_KEY))
const portions = ref(savedPortions >= 1 ? savedPortions : 4)

const savedCustomRecipes = (() => {
  try {
    const parsed = JSON.parse(localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
})()

const recipes = reactive([...savedCustomRecipes, ...recipesList])

const recipeOfDay = ref(recipesList.find((recipe) => recipe.id === RECIPE_OF_DAY_ID))

const currentViewComponent = computed(() => (viewMode.value === 'grid' ? RecipeGrid : RecipeList))

const modalCalculatedIngredients = computed(() =>
  (selectedRecipe.value?.ingredients || []).map((ingredient) => ({
    ...ingredient,
    totalAmount: Number((ingredient.amountPerPortion * portions.value).toFixed(2))
  }))
)

const modalIngredients = computed(() => modalCalculatedIngredients.value.slice(0, 6))

const remainingIngredientsCount = computed(() =>
  Math.max(0, modalCalculatedIngredients.value.length - 6)
)

const modalSteps = computed(() =>
  selectedRecipe.value?.steps ? selectedRecipe.value.steps.slice(0, 3) : []
)

const themeToggle = computed(() =>
  isDark.value
    ? { icon: iconSun, ariaLabel: 'Увімкнути світлу тему' }
    : { icon: iconMoon, ariaLabel: 'Увімкнути темну тему' }
)
const ingredientsCountLabel = computed(
  () => `Інгредієнтів: ${recipeOfDay.value?.ingredientsCount || 0}`
)

const calculatedIngredients = computed(() =>
  (recipeOfDay.value?.ingredients || []).map((ingredient) => ({
    ...ingredient,
    totalAmount: Number((ingredient.amountPerPortion * portions.value).toFixed(2))
  }))
)

const resultsCountText = computed(() => {
  const count = filteredRecipes.value.length
  const lastTwo = count % 100
  const lastOne = count % 10

  let word = 'рецептів'
  if (lastTwo < 11 || lastTwo > 14) {
    if (lastOne === 1) {
      word = 'рецепт'
    } else if (lastOne >= 2 && lastOne <= 4) {
      word = 'рецепти'
    }
  }

  return `Знайдено ${count} ${word}`
})

const filteredRecipes = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return recipes.filter((recipe) => {
    const matchesPage = activePage.value !== 'favorites' || favoriteIds.value.includes(recipe.id)
    const matchesSearch = !query || recipe.title.toLowerCase().includes(query)
    const matchesCategory = !selectedCategory.value || recipe.category === selectedCategory.value
    return matchesPage && matchesSearch && matchesCategory
  })
})

const openRecipeDetails = (recipe) => {
  openedRecipe.value = recipe
  selectedRecipe.value = null
  activePage.value = 'details'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const toggleTheme = () => {
  isDark.value = !isDark.value
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
}

const toggleFavorite = (recipeId) => {
  const index = favoriteIds.value.indexOf(recipeId)
  if (index === -1) {
    favoriteIds.value.push(recipeId)
  } else {
    favoriteIds.value.splice(index, 1)
  }
}

const decreasePortions = () => {
  if (portions.value > 1) {
    portions.value--
  }
}

const increasePortions = () => {
  portions.value++
}

const openRecipeModal = (recipe) => {
  selectedRecipe.value = recipe
}

const closeRecipeModal = () => {
  selectedRecipe.value = null
}

const handleAddRecipe = (newRecipe) => {
  recipes.unshift(newRecipe)

  const customOnly = recipes.filter((item) => !recipesList.some((base) => base.id === item.id))
  localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(customOnly))

  activePage.value = 'catalog'
}

onMounted(() => {
  try {
    const rawFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (!rawFavorites) return

    const savedFavorites = JSON.parse(rawFavorites)
    if (Array.isArray(savedFavorites)) {
      favoriteIds.value = savedFavorites
    }
  } catch (error) {
    console.warn('Не вдалося прочитати обране з localStorage:', error)
    localStorage.removeItem(FAVORITES_STORAGE_KEY)
  }
})

watch(
  isDark,
  (darkValue) => {
    document.documentElement.classList.toggle('dark', darkValue)
    localStorage.setItem(THEME_STORAGE_KEY, darkValue ? 'dark' : 'light')
  },
  { immediate: true }
)

watch(searchQuery, (newQuery) => {
  console.log('Пошуковий запит:', newQuery)
})

watch(portions, (newVal) => {
  localStorage.setItem(PORTIONS_STORAGE_KEY, String(newVal))
})

watch(
  favoriteIds,
  (newIds) => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(newIds))
  },
  { deep: true }
)

watch(viewMode, (newMode) => {
  localStorage.setItem(VIEW_MODE_STORAGE_KEY, newMode)
})

watch(activePage, (newPage) => {
  localStorage.setItem(PAGE_STORAGE_KEY, newPage)
})
</script>

<template>
  <header class="app-navbar">
    <div class="navbar-inner">
      <div class="brand-logo">
        <span class="brand-badge">
          <img :src="iconChefHat" alt="Логотип Смачно" class="brand-icon" />
        </span>
        <span class="brand-name">Смачно</span>
      </div>

      <div class="navbar-actions">
        <button
          type="button"
          class="nav-pill"
          :class="{ 'is-active': activePage === 'catalog' }"
          @click="activePage = 'catalog'"
        >
          <span class="nav-pill-text">Каталог</span>
        </button>

        <button
          type="button"
          class="nav-pill"
          :class="{ 'is-active': activePage === 'favorites' }"
          @click="activePage = 'favorites'"
        >
          <span class="nav-pill-text">Обране</span>
          <span v-if="favoriteIds.length > 0" class="nav-fav-count">{{ favoriteIds.length }}</span>
        </button>

        <button
          type="button"
          class="nav-pill"
          :class="{ 'is-active': activePage === 'add' }"
          @click="activePage = activePage === 'add' ? 'catalog' : 'add'"
        >
          <span class="nav-pill-text">
            {{ activePage === 'add' ? 'Каталог' : 'Додати рецепт' }}
          </span>
        </button>

        <button
          @click="toggleTheme"
          type="button"
          class="theme-toggle-btn"
          :aria-label="themeToggle.ariaLabel"
        >
          <img :src="themeToggle.icon" alt="Тема" class="theme-icon" />
        </button>
      </div>
    </div>
  </header>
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
      :is-favorite="favoriteIds.includes(openedRecipe.id)"
      @back="activePage = 'catalog'"
      @toggle-favorite="toggleFavorite"
      @decrease-portions="decreasePortions"
      @increase-portions="increasePortions"
    />

    <template v-else>
      <section v-if="activePage === 'catalog' && recipeOfDay" class="hero-recipe-banner">
        <div class="hero-media">
          <img v-if="recipeOfDay.image" :src="recipeOfDay.image" :alt="recipeOfDay.title" />
        </div>

        <div class="hero-content">
          <div class="badge-row">
            <span class="category-badge-pill hero-badge-day">Рецепт дня</span>
            <span v-if="recipeOfDay.isVegetarian" class="category-badge-pill type-veg">
              <img :src="iconLeaf" alt="" class="icon-leaf" />
              Вегетаріанська
            </span>
          </div>

          <h1 class="hero-title">{{ recipeOfDay.title }}</h1>
          <p class="hero-desc">
            Ніжні сирники на сковорідці з теплим соусом із заморожених ягід. Готуються з простих
            продуктів і смакують як удома.
          </p>

          <div class="hero-meta-row">
            <span class="meta-item">
              <img :src="iconClock" alt="" class="icon-clock" />
              {{ recipeOfDay.cookingTime }} хв
            </span>
            <span class="meta-item">
              <img :src="iconList" alt="" class="icon-list" />
              {{ recipeOfDay.ingredientsCount }} інгредієнтів
            </span>
            <span class="meta-item"> {{ portions }} порц. </span>
          </div>
        </div>
      </section>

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

        <component
          :is="currentViewComponent"
          v-if="filteredRecipes.length > 0"
          :recipes="filteredRecipes"
          :favorite-ids="favoriteIds"
          @toggle-favorite="toggleFavorite"
          @select-recipe="openRecipeModal"
        />

        <div v-else class="empty-state-box">
          <img :src="iconSearch" alt="" class="empty-state-icon" />
          <h3 class="empty-state-title">Такого рецепта ще немає</h3>
          <p class="empty-state-desc">Спробуйте іншу назву або приберіть фільтр категорії.</p>
          <BaseButton variant="secondary" label="Скинути фільтри" @click="resetFilters" />
        </div>
      </section>

      <section v-if="activePage === 'catalog'" class="practice-widgets-grid">
        <div class="ingredients-preview">
          <div class="ingredients-header">
            <div>
              <h3 class="ingredients-title">Інгредієнти</h3>
              <span class="ingredients-count-badge">{{ ingredientsCountLabel }}</span>
            </div>

            <div class="portions-counter">
              <button
                class="portions-btn"
                @click="decreasePortions"
                :disabled="portions <= 1"
                aria-label="Зменшити кількість порцій"
              >
                −
              </button>

              <div class="portions-info">
                <span class="portions-value">{{ portions }}</span>
                <span class="portions-label">порції</span>
              </div>

              <button
                class="portions-btn"
                @click="increasePortions"
                aria-label="Збільшити кількість порцій"
              >
                +
              </button>
            </div>
          </div>

          <ul class="ingredients-list">
            <li v-for="item in calculatedIngredients" :key="item.id" class="ingredient-item">
              <div class="ingredient-name-wrapper">
                <span class="ingredient-dot"></span>
                <span class="ingredient-name">{{ item.name }}</span>
              </div>
              <span class="ingredient-amount">{{ item.totalAmount }} {{ item.unit }}</span>
            </li>
          </ul>
        </div>

        <div class="timer-column">
          <BaseButton
            variant="secondary"
            size="sm"
            class="timer-toggle-action"
            :label="showTimer ? 'Сховати таймер' : 'Показати таймер'"
            @click="showTimer = !showTimer"
          />

          <CookingTimer v-if="showTimer" :initial-minutes="recipeOfDay.cookingTime" />
        </div>
      </section>
    </template>

    <BaseModal v-if="selectedRecipe" @close="closeRecipeModal">
      <template #header>
        {{ selectedRecipe.title }}
      </template>

      <div class="modal-recipe-content">
        <div class="modal-meta-row">
          <span class="category-badge-pill type-breakfast">{{ selectedRecipe.category }}</span>
          <span v-if="selectedRecipe.isVegetarian" class="category-badge-pill type-veg">
            <img :src="iconLeaf" alt="" class="icon-leaf" />
            Вегетаріанська
          </span>
          <span class="meta-item">{{ selectedRecipe.cookingTime }} хв</span>
          <span class="meta-item">· {{ selectedRecipe.ingredientsCount }} інгредієнтів</span>
          <span class="meta-item">· {{ portions }} порції</span>
        </div>

        <h4 class="modal-section-title">Інгредієнти</h4>
        <ul class="ingredients-list">
          <li v-for="item in modalIngredients" :key="item.id" class="ingredient-item">
            <div class="ingredient-name-wrapper">
              <span class="ingredient-dot"></span>
              <span class="ingredient-name">{{ item.name }}</span>
            </div>
            <span class="ingredient-amount">{{ item.totalAmount }} {{ item.unit }}</span>
          </li>
        </ul>

        <p v-if="remainingIngredientsCount > 0" class="modal-more-hint">
          + ще {{ remainingIngredientsCount }} інгредієнти на сторінці рецепта
        </p>

        <h4 class="modal-section-title">Приготування</h4>
        <ol class="modal-steps-list">
          <li v-for="(step, index) in modalSteps" :key="index" class="modal-step-item">
            <span class="modal-step-number">{{ index + 1 }}</span>
            <span class="modal-step-text">{{ step }}</span>
          </li>
        </ol>
      </div>

      <template #footer>
        <BaseButton
          variant="ghost"
          label="Відкрити сторінку рецепта"
          @click="openRecipeDetails(selectedRecipe)"
        />

        <div class="modal-footer-right">
          <BaseButton variant="secondary" label="Закрити" @click="closeRecipeModal" />
          <BaseButton
            variant="primary"
            :heart-active="favoriteIds.includes(selectedRecipe.id)"
            :icon="iconHeart"
            :label="favoriteIds.includes(selectedRecipe.id) ? 'В обраному' : 'В обране'"
            @click="toggleFavorite(selectedRecipe.id)"
          />
        </div>
      </template>
    </BaseModal>
  </main>
</template>

<style scoped>
.app-navbar {
  width: 100%;
  border-bottom: 1px solid var(--border-default);
  background-color: var(--navbar-bg);
}

.navbar-inner {
  width: 100%;
  padding: 16px 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-primary);
}

.brand-badge {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background-color: var(--accent-default);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-icon {
  width: 20px;
  height: 20px;
  filter: brightness(0) invert(1);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-pill {
  font-family: var(--font-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.2;
  padding: 6px 14px;
  border-radius: 9999px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.nav-pill.is-active {
  background-color: var(--accent-soft);
  color: var(--accent-default);
}

.nav-fav-count {
  background-color: var(--accent-default);
  color: var(--text-on-accent);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 9999px;
}

.theme-toggle-btn {
  background: transparent;
  border: 1px solid transparent;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.theme-toggle-btn:hover {
  background-color: var(--bg-subtle);
}

.theme-icon {
  width: 18px;
  height: 18px;
  filter: var(--icon-filter);
}

/* Банер: Рецепт дня */
.hero-recipe-banner {
  display: grid;
  grid-template-columns: 44% 1fr;
  background-color: var(--accent-soft);
  border-radius: 20px;
  overflow: hidden;
  width: 100%;
  margin-bottom: 56px;
  min-height: 300px;
}

.hero-media {
  position: relative;
  background: linear-gradient(135deg, var(--image-placeholder-a), var(--image-placeholder-b));
  min-height: 260px;
}

.hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-content {
  padding: 40px 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 14px;
}

.hero-badge-day {
  background-color: var(--hero-badge-bg);
  color: var(--hero-badge-color);
}

.hero-title {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.hero-desc {
  font-family: var(--font-text);
  font-size: 16px;
  font-weight: 400;
  color: var(--text-muted);
  max-width: 520px;
  line-height: 1.5;
}

.hero-meta-row {
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-top: 4px;
}

/* Каталог */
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

/* Віджети інгредієнтів та таймера */
.practice-widgets-grid {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 32px;
  width: 100%;
  margin-top: 56px;
  padding-top: 40px;
  border-top: 1px solid var(--border-default);
  align-items: start;
}

.ingredients-preview {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ingredients-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.ingredients-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.ingredients-count-badge {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.portions-counter {
  display: inline-flex;
  align-items: center;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-default);
  border-radius: 9999px;
  padding: 3px;
  gap: 12px;
}

.portions-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background-color: var(--bg-surface);
  color: var(--text-primary);
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.portions-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.portions-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 40px;
}

.portions-value {
  font-weight: 700;
  font-size: 0.9rem;
  line-height: 1;
}

.portions-label {
  font-size: 0.65rem;
  color: var(--text-muted);
}

.ingredients-list {
  list-style: none;
  display: flex;
  flex-direction: column;
}

.ingredient-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-default);
}

.ingredient-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.ingredient-name-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ingredient-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--accent-default);
  flex-shrink: 0;
}

.ingredient-amount {
  font-weight: 600;
  white-space: nowrap;
}

.timer-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.timer-toggle-action {
  align-self: flex-start;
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

@media (max-width: 1024px) {
  .recipes-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .hero-recipe-banner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .navbar-inner {
    padding: 12px 16px;
  }
  .nav-pill-text {
    display: none;
  }
  .recipes-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .practice-widgets-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.modal-recipe-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modal-meta-line {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.modal-subtitle {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-top: 4px;
}

.modal-recipe-content {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.modal-meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-family: var(--font-text);
  font-size: 14px;
  color: var(--text-muted);
}

.modal-section-title {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-top: 6px;
}

.modal-more-hint {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.modal-steps-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal-step-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-family: var(--font-text);
  font-size: 16px;
  line-height: 1.45;
  color: var(--text-primary);
}

.modal-step-number {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: var(--accent-soft);
  color: var(--accent-default);
  font-size: 0.8rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.modal-footer-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
