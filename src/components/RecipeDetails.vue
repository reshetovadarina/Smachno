<script setup>
import { ref, inject, computed } from 'vue'
import { THEME_KEY, getCategoryBadgeClass, CUSTOM_RECIPES_STORAGE_KEY } from '../data/constants.js'
import { usePortionsStore } from '../stores/portions.js'
import BaseButton from './Base/BaseButton.vue'
import CookingTimer from './CookingTimer.vue'
import RecipeIngredientsCard from './RecipeIngredientsCard.vue'
import RecipeStepsCard from './RecipeStepsCard.vue'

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
        <RecipeIngredientsCard :ingredients="recipe.ingredients" />

        <div class="details-right-column">
          <CookingTimer :initial-minutes="recipe.cookingTime" />
          <RecipeStepsCard :steps="recipe.steps" />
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
  gap: 24px;
}

.details-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.details-top-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.back-to-catalog-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  padding: 6px 4px;
  font-family: var(--font-text);
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.2s;
}

.back-to-catalog-btn:hover {
  color: var(--text-primary);
}

.back-arrow-icon {
  width: 16px;
  height: 16px;
  filter: var(--icon-filter);
}

.details-hero-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 20px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  min-height: 290px;
}

.details-media {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 260px;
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
  width: 44px;
  height: 44px;
  opacity: 0.4;
  filter: var(--icon-filter);
}

.details-info {
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
}

.details-title {
  font-family: var(--font-display);
  font-size: 2.1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.2;
}

.details-meta-row {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.details-content-grid {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 24px;
  align-items: start;
}

.details-right-column {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

@media (max-width: 900px) {
  .details-hero-card,
  .details-content-grid {
    grid-template-columns: 1fr;
  }

  .details-info {
    padding: 24px;
  }
}

@media (max-width: 600px) {
  .details-title {
    font-size: 1.65rem;
  }
}
</style>
