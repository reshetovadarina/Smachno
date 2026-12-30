<script setup>
import { computed } from 'vue'
import { usePortionsStore } from '../stores/portions.js'

const props = defineProps({
  ingredients: {
    type: Array,
    default: () => []
  }
})

const portionsStore = usePortionsStore()

const calculatedIngredients = computed(() =>
  (props.ingredients || []).map((ingredient) => ({
    ...ingredient,
    totalAmount: Number((ingredient.amountPerPortion * portionsStore.portions).toFixed(2))
  }))
)
</script>

<template>
  <div class="details-ingredients-card">
    <div class="ingredients-header">
      <div>
        <h3 class="ingredients-title">Інгредієнти</h3>
        <span class="ingredients-count-badge"> Інгредієнтів: {{ ingredients?.length || 0 }} </span>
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
</template>

<style scoped>
.details-ingredients-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 20px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ingredients-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.ingredients-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 4px;
}

.ingredients-count-badge {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.portions-counter {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 6px 10px;
}

.portions-btn {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-surface);
  color: var(--text-primary);
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition:
    border-color 0.2s,
    background-color 0.2s;
}

.portions-btn:hover:not(:disabled) {
  border-color: var(--accent-default);
}

.portions-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.portions-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 44px;
}

.portions-value {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--text-primary);
  line-height: 1.1;
}

.portions-label {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.ingredients-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ingredient-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 10px;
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
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--accent-default);
  flex-shrink: 0;
}

.ingredient-name {
  font-size: 0.95rem;
  color: var(--text-primary);
}

.ingredient-amount {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-muted);
  white-space: nowrap;
}

@media (max-width: 600px) {
  .details-ingredients-card {
    padding: 18px;
  }
}
</style>
