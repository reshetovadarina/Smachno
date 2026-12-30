<script setup>
import { ref, inject } from 'vue'
import { THEME_KEY, getCategoryBadgeClass } from '../data/constants.js'
import { useRecipeNavigation } from '../composables/useRecipeNavigation.js'
import iconHeart from '../icons/heart.svg'
import iconLeaf from '../icons/leaf.svg'
import iconClock from '../icons/clock.svg'
import iconList from '../icons/list.svg'
import iconHeartFilled from '../icons/heart-filled.svg'
import iconUtensils from '../icons/utensils.svg'

const { isDark } = inject(THEME_KEY, {
  isDark: ref(false),
  toggleTheme: () => {}
})

const { openRecipePage } = useRecipeNavigation()

defineProps({
  recipe: {
    type: Object,
    required: true
  },
  isFavorite: {
    type: Boolean,
    default: false
  }
})

defineEmits(['toggle-favorite'])
</script>

<template>
  <article
    class="recipe-card"
    :class="{ 'is-dark': isDark }"
    role="button"
    tabindex="0"
    :aria-label="`Відкрити рецепт: ${recipe.title}`"
    @click="openRecipePage(recipe)"
    @keydown.enter.prevent="openRecipePage(recipe)"
    @keydown.space.prevent="openRecipePage(recipe)"
  >
    <div class="recipe-card-vertical">
      <div class="card-media-wrapper">
        <img v-if="recipe.image" :src="recipe.image" :alt="recipe.title" class="recipe-main-img" />
        <div v-else class="media-placeholder-box">
          <img :src="iconUtensils" alt="" aria-hidden="true" class="placeholder-utensils-icon" />
        </div>

        <button
          type="button"
          class="card-favorite-action"
          :class="{ 'is-favorite': isFavorite }"
          :aria-label="isFavorite ? 'Видалити з обраного' : 'В обране'"
          :aria-pressed="isFavorite"
          title="В обране"
          @click.stop="$emit('toggle-favorite', recipe.id)"
          @keydown.enter.stop
          @keydown.space.stop
        >
          <img
            :src="isFavorite ? iconHeartFilled : iconHeart"
            alt=""
            aria-hidden="true"
            class="icon-heart"
          />
        </button>
      </div>

      <div class="card-body-details">
        <div class="badge-row">
          <span class="category-badge-pill" :class="getCategoryBadgeClass(recipe.category)">
            {{ recipe.category }}
          </span>

          <span v-if="recipe.isVegetarian" class="category-badge-pill type-veg">
            <img :src="iconLeaf" alt="" aria-hidden="true" class="icon-leaf" />
            Вегетаріанська
          </span>
        </div>

        <h3 class="card-recipe-title">{{ recipe.title }}</h3>

        <div class="card-meta-info-row">
          <span class="meta-item">
            <img :src="iconClock" alt="" aria-hidden="true" class="icon-clock" />
            {{ recipe.cookingTime }} хв
          </span>
          <span class="meta-item">
            <img :src="iconList" alt="" aria-hidden="true" class="icon-list" />
            {{ recipe.ingredientsCount }} інгредієнтів
          </span>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.recipe-card {
  border-radius: 16px;
}

.recipe-card:focus-visible {
  outline: 2px solid var(--accent-default);
  outline-offset: 2px;
}

.recipe-card-vertical {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  overflow: hidden;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  cursor: pointer;
}

.recipe-card-vertical:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(36, 25, 17, 0.08);
}

.card-media-wrapper {
  position: relative;
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, var(--image-placeholder-a), var(--image-placeholder-b));
}

.recipe-main-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.media-placeholder-box {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-utensils-icon {
  width: 32px;
  height: 32px;
  opacity: 0.4;
  filter: var(--icon-filter);
}

.card-favorite-action {
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: transform 0.15s;
}

.card-favorite-action:hover {
  transform: scale(1.06);
}

.icon-heart {
  width: 16px;
  height: 16px;
}

.card-favorite-action:not(.is-favorite) .icon-heart {
  filter: var(--icon-filter);
}

.card-body-details {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card-recipe-title {
  font-family: var(--font-text);
  font-size: 18px;
  font-weight: 550;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.3;
}

.card-meta-info-row {
  display: flex;
  gap: 16px;
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 2px;
}
</style>
