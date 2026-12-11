<script setup>
import { ref } from 'vue'
import BaseButton from './Base/BaseButton.vue'
import CookingTimer from './CookingTimer.vue'

defineProps({
  recipe: {
    type: Object,
    required: true
  },
  portions: {
    type: Number,
    required: true
  },
  ingredients: {
    type: Array,
    default: () => []
  }
})

defineEmits(['decrease-portions', 'increase-portions'])

const showTimer = ref(true)
</script>
<template>
  <section class="practice-widgets-grid">
    <div class="ingredients-preview">
      <div class="ingredients-header">
        <div>
          <h3 class="ingredients-title">Інгредієнти</h3>
          <span class="ingredients-count-badge">
            Інгредієнтів: {{ recipe.ingredientsCount || 0 }}
          </span>
        </div>

        <div class="portions-counter">
          <button
            type="button"
            class="portions-btn"
            :disabled="portions <= 1"
            aria-label="Зменшити кількість порцій"
            @click="$emit('decrease-portions')"
          >
            −
          </button>

          <div class="portions-info">
            <span class="portions-value">{{ portions }}</span>
            <span class="portions-label">порції</span>
          </div>

          <button
            type="button"
            class="portions-btn"
            aria-label="Збільшити кількість порцій"
            @click="$emit('increase-portions')"
          >
            +
          </button>
        </div>
      </div>

      <ul class="ingredients-list">
        <li v-for="item in ingredients" :key="item.id" class="ingredient-item">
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

      <CookingTimer v-if="showTimer" :initial-minutes="recipe.cookingTime" />
    </div>
  </section>
</template>
<style scoped>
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

@media (max-width: 768px) {
  .practice-widgets-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>
