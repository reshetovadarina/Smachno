<script setup>
import { ref, inject, computed } from 'vue'
import { THEME_KEY, getCategoryBadgeClass, CUSTOM_RECIPES_STORAGE_KEY } from '../data/constants.js'
import { usePortionsStore } from '../stores/portions.js'
import BaseButton from './Base/BaseButton.vue'
import CookingTimer from './CookingTimer.vue'

import iconArrowLeft from '../icons/arrow-left.svg'
import iconLeaf from '../icons/leaf.svg'
import iconClock from '../icons/clock.svg'
import iconList from '../icons/list.svg'
import iconHeart from '../icons/heart.svg'
import iconHeartFilled from '../icons/heart-filled.svg'
import iconUtensils from '../icons/utensils.svg'

const { isDark } = inject(THEME_KEY, {
  isDark: ref(false),
  toggleTheme: () => {}
})

const portionsStore = usePortionsStore()

const props = defineProps({
  recipe: {
    type: Object,
    required: true
  },
  isCustom: {
    type: Boolean,
    default: false
  },
  isFavorite: {
    type: Boolean,
    default: false
  }
})

defineEmits(['back', 'toggle-favorite', 'delete'])

const canDelete = computed(() => {
  const currentId = String(props.recipe?.id || '')
  if (!currentId) return false
  if (props.isCustom || props.recipe?.isCustom || currentId.startsWith('custom-')) return true

  try {
    const raw = localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY)
    const list = raw ? JSON.parse(raw) : []
    return Array.isArray(list) && list.some((item) => String(item.id) === currentId)
  } catch {
    return false
  }
})

const calculatedIngredients = computed(() =>
  (props.recipe.ingredients || []).map((ingredient) => ({
    ...ingredient,
    totalAmount: Number((ingredient.amountPerPortion * portionsStore.portions).toFixed(2))
  }))
)
</script>

<template>
  <article class="recipe-card" :class="{ 'is-dark': isDark }">
    <section class="recipe-details-page">
      <div class="details-top-bar">
        <button type="button" class="back-to-catalog-btn" @click="$emit('back')">
          <img :src="iconArrowLeft" alt="" aria-hidden="true" class="back-arrow-icon" />
          <span>Назад до каталогу</span>
        </button>

        <div class="details-top-actions">
          <BaseButton
            v-if="canDelete"
            variant="secondary"
            label="Видалити рецепт"
            @click="$emit('delete', recipe.id)"
          />
          <BaseButton
            variant="secondary"
            :heart-active="isFavorite"
            :icon="isFavorite ? iconHeartFilled : iconHeart"
            :label="isFavorite ? 'В обраному' : 'В обране'"
            @click="$emit('toggle-favorite', recipe.id)"
          />
        </div>
      </div>

      <div class="details-hero-card">
        <div class="details-media">
          <img v-if="recipe.image" :src="recipe.image" :alt="recipe.title" class="details-img" />
          <div v-else class="details-placeholder">
            <img :src="iconUtensils" alt="" aria-hidden="true" class="details-placeholder-icon" />
          </div>
        </div>

        <div class="details-info">
          <div class="badge-row">
            <span class="category-badge-pill" :class="getCategoryBadgeClass(recipe.category)">
              {{ recipe.category }}
            </span>
            <span v-if="recipe.isVegetarian" class="category-badge-pill type-veg">
              <img :src="iconLeaf" alt="" aria-hidden="true" class="icon-leaf" />
              Вегетаріанська
            </span>
          </div>

          <h1 class="details-title">{{ recipe.title }}</h1>

          <div class="details-meta-row">
            <span class="meta-item">
              <img :src="iconClock" alt="" aria-hidden="true" class="icon-clock" />
              {{ recipe.cookingTime }} хв
            </span>
            <span class="meta-item">
              <img :src="iconList" alt="" aria-hidden="true" class="icon-list" />
              {{ recipe.ingredients?.length || recipe.ingredientsCount }} інгредієнтів
            </span>
            <span class="meta-item">{{ portionsStore.portions }} порц.</span>
          </div>
        </div>
      </div>

      <div class="details-content-grid">
        <div class="details-ingredients-card">
          <div class="ingredients-header">
            <div>
              <h3 class="ingredients-title">Інгредієнти</h3>
              <span class="ingredients-count-badge">
                Інгредієнтів: {{ recipe.ingredients?.length || 0 }}
              </span>
            </div>

            <div class="portions-counter">
              <button
                type="button"
                class="portions-btn"
                :disabled="portionsStore.portions <= 1"
                aria-label="Зменшити кількість порцій"
                @click="portionsStore.decreasePortions"
              >
                −
              </button>

              <div class="portions-info">
                <span class="portions-value">{{ portionsStore.portions }}</span>
                <span class="portions-label">порції</span>
              </div>

              <button
                type="button"
                class="portions-btn"
                aria-label="Збільшити кількість порцій"
                @click="portionsStore.increasePortions"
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

        <div class="details-right-column">
          <CookingTimer :initial-minutes="recipe.cookingTime" />

          <div class="details-steps-card">
            <h3 class="details-steps-title">Приготування</h3>

            <ol class="details-steps-list">
              <li v-for="(step, index) in recipe.steps" :key="index" class="details-step-item">
                <span class="details-step-num">{{ index + 1 }}</span>
                <span class="details-step-text">{{ step }}</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.recipe-details-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.details-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.back-to-catalog-btn {
  background: transparent;
  border: none;
  font-family: var(--font-text);
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: color 0.2s;
}

.back-arrow-icon {
  width: 18px;
  height: 18px;
  opacity: 0.75;
  filter: var(--icon-filter);
  transition:
    opacity 0.2s,
    transform 0.2s;
}

.back-to-catalog-btn:hover {
  color: var(--accent-default);
}

.back-to-catalog-btn:hover .back-arrow-icon {
  opacity: 1;
  transform: translateX(-2px);
}

.details-hero-card {
  display: grid;
  grid-template-columns: 42% 1fr;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 20px;
  overflow: hidden;
}

.details-media {
  min-height: 280px;
  background: linear-gradient(135deg, var(--image-placeholder-a), var(--image-placeholder-b));
}

.details-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.details-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.details-placeholder-icon {
  width: 48px;
  height: 48px;
  opacity: 0.4;
  filter: var(--icon-filter);
}

.details-info {
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
}

.details-title {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.details-meta-row {
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.details-content-grid {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 32px;
  align-items: start;
}

.details-ingredients-card,
.details-steps-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ingredients-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.ingredients-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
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

.details-right-column {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.details-steps-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
}

.details-steps-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.details-step-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.details-step-num {
  width: 26px;
  height: 26px;
  min-width: 26px;
  border-radius: 50%;
  background-color: var(--accent-soft);
  color: var(--accent-default);
  font-family: var(--font-text);
  font-size: 0.8rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.details-step-text {
  font-family: var(--font-text);
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-primary);
  margin: 0;
}

.details-top-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
@media (max-width: 1024px) {
  .details-hero-card,
  .details-content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .details-top-bar {
    flex-wrap: wrap;
    gap: 10px;
  }

  .details-top-actions {
    width: 100%;
    justify-content: flex-end;
    flex-wrap: wrap;
  }

  .details-hero,
  .details-body-grid {
    grid-template-columns: 1fr;
    flex-direction: column;
  }

  .details-title {
    font-size: 1.6rem;
  }

  .details-stats-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
}
</style>
