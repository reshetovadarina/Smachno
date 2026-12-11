<script setup>
import { computed } from 'vue'
import BaseModal from './Base/BaseModal.vue'
import BaseButton from './Base/BaseButton.vue'
import iconLeaf from '../icons/leaf.svg'
import iconHeart from '../icons/heart.svg'

const props = defineProps({
  recipe: {
    type: Object,
    required: true
  },
  portions: {
    type: Number,
    required: true
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  calculatedIngredients: {
    type: Array,
    default: () => []
  }
})

defineEmits(['close', 'open-details', 'toggle-favorite'])

const previewIngredients = computed(() => props.calculatedIngredients.slice(0, 6))
const remainingCount = computed(() => Math.max(0, props.calculatedIngredients.length - 6))
const previewSteps = computed(() => (props.recipe.steps || []).slice(0, 3))
</script>
<template>
  <BaseModal @close="$emit('close')">
    <template #header>
      {{ recipe.title }}
    </template>

    <div class="modal-recipe-content">
      <div class="modal-meta-row">
        <span class="category-badge-pill type-breakfast">{{ recipe.category }}</span>
        <span v-if="recipe.isVegetarian" class="category-badge-pill type-veg">
          <img :src="iconLeaf" alt="" class="icon-leaf" />
          Вегетаріанська
        </span>
        <span class="meta-item">{{ recipe.cookingTime }} хв</span>
        <span class="meta-item">· {{ recipe.ingredientsCount }} інгредієнтів</span>
        <span class="meta-item">· {{ portions }} порції</span>
      </div>

      <h4 class="modal-section-title">Інгредієнти</h4>
      <ul class="ingredients-list">
        <li v-for="item in previewIngredients" :key="item.id" class="ingredient-item">
          <div class="ingredient-name-wrapper">
            <span class="ingredient-dot"></span>
            <span class="ingredient-name">{{ item.name }}</span>
          </div>
          <span class="ingredient-amount">{{ item.totalAmount }} {{ item.unit }}</span>
        </li>
      </ul>

      <p v-if="remainingCount > 0" class="modal-more-hint">
        + ще {{ remainingCount }} інгредієнти на сторінці рецепта
      </p>

      <h4 class="modal-section-title">Приготування</h4>
      <ol class="modal-steps-list">
        <li v-for="(step, index) in previewSteps" :key="index" class="modal-step-item">
          <span class="modal-step-number">{{ index + 1 }}</span>
          <span class="modal-step-text">{{ step }}</span>
        </li>
      </ol>
    </div>

    <template #footer>
      <BaseButton
        variant="ghost"
        label="Відкрити сторінку рецепта"
        @click="$emit('open-details', recipe)"
      />

      <div class="modal-footer-right">
        <BaseButton variant="secondary" label="Закрити" @click="$emit('close')" />
        <BaseButton
          variant="primary"
          :heart-active="isFavorite"
          :icon="iconHeart"
          :label="isFavorite ? 'В обраному' : 'В обране'"
          @click="$emit('toggle-favorite', recipe.id)"
        />
      </div>
    </template>
  </BaseModal>
</template>
<style scoped>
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
