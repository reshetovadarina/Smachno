<script setup>
import { ref, inject } from 'vue'
import { THEME_KEY, getCategoryBadgeClass } from '../data/constants.js'
import { useRecipeNavigation } from '../composables/useRecipeNavigation.js'
import iconHeart from '../icons/heart.svg'
import iconHeartFilled from '../icons/heart-filled.svg'
import iconLeaf from '../icons/leaf.svg'
import iconClock from '../icons/clock.svg'
import iconList from '../icons/list.svg'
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
    <div class="recipe-card-horizontal">
      <div class="list-media-wrapper">
        <img v-if="recipe.image" :src="recipe.image" :alt="recipe.title" class="list-main-img" />
        <div v-else class="list-placeholder-box">
          <img :src="iconUtensils" alt="" aria-hidden="true" class="placeholder-utensils-icon" />
        </div>
      </div>

      <div class="list-body-details">
        <h3 class="list-recipe-title">{{ recipe.title }}</h3>

        <div class="badge-row">
          <span class="category-badge-pill" :class="getCategoryBadgeClass(recipe.category)">
            {{ recipe.category }}
          </span>

          <span v-if="recipe.isVegetarian" class="category-badge-pill type-veg">
            <img :src="iconLeaf" alt="" aria-hidden="true" class="icon-leaf" />
            Вегетаріанська
          </span>
        </div>

        <div class="list-meta-info-row">
          <span class="meta-item">
            <img :src="iconClock" alt="" aria-hidden="true" class="icon-clock" />
            {{ recipe.cookingTime }} хв
          </span>
          <span class="meta-item">
            <img :src="iconList" alt="" aria-hidden="true" class="icon-list" />
            {{ recipe.ingredients?.length || recipe.ingredientsCount }} інгредієнтів
          </span>
        </div>
      </div>

      <button
        type="button"
        class="list-favorite-action"
        :class="{ 'is-favorite': isFavorite }"
        :aria-label="isFavorite ? 'Видалити з обраного' : 'В обране'"
        :aria-pressed="isFavorite"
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

.recipe-card-horizontal {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  padding: 14px 20px 14px 14px;
  display: flex;
  align-items: center;
  gap: 20px;
  width: 100%;
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.recipe-card-horizontal:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(36, 25, 17, 0.08);
}

.list-media-wrapper {
  width: 96px;
  height: 96px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  background: linear-gradient(135deg, var(--image-placeholder-a), var(--image-placeholder-b));
}

.list-main-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.list-placeholder-box {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-utensils-icon {
  width: 28px;
  height: 28px;
  opacity: 0.4;
  filter: var(--icon-filter);
}

.list-body-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.list-recipe-title {
  font-family: var(--font-text);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.list-meta-info-row {
  display: flex;
  gap: 16px;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.list-favorite-action {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s;
}

.list-favorite-action:hover {
  transform: scale(1.06);
}

.icon-heart {
  width: 16px;
  height: 16px;
}

.list-favorite-action:not(.is-favorite) .icon-heart {
  filter: var(--icon-filter);
}

.list-favorite-action.is-favorite .icon-heart {
  filter: invert(39%) sepia(83%) saturate(2258%) hue-rotate(340deg) brightness(94%) contrast(92%);
}

@media (max-width: 600px) {
  .recipe-card-horizontal {
    flex-direction: column;
    align-items: stretch;
    padding: 14px;
    gap: 12px;
  }

  .list-media-wrapper {
    width: 100%;
    height: 180px;
  }
}
</style>
