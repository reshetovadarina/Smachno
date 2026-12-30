<script setup>
import BaseInput from './Base/BaseInput.vue'
import iconTrash from '../icons/trash.svg'

const ingredients = defineModel({ type: Array, required: true })

defineProps({
  error: {
    type: String,
    default: ''
  }
})

const checkAutoAddIngredient = () => {
  const lastRow = ingredients.value[ingredients.value.length - 1]
  if (lastRow.name.trim() !== '' || String(lastRow.amount).trim() !== '') {
    ingredients.value.push({
      id: Date.now() + Math.random(),
      name: '',
      amount: ''
    })
  }
}

const removeIngredient = (index) => {
  if (ingredients.value.length > 1) {
    ingredients.value.splice(index, 1)
  }
}
</script>

<template>
  <div class="ingredients-block">
    <div class="ingredients-top-row">
      <span class="section-field-label">Інгредієнти *</span>
      <span class="section-field-hint">Хоча б один інгредієнт</span>
    </div>

    <div class="ingredients-rows">
      <div v-for="(item, index) in ingredients" :key="item.id" class="ingredient-pair-row">
        <BaseInput
          v-model="item.name"
          :placeholder="index === ingredients.length - 1 ? 'Наприклад, борошно' : 'Назва продукту'"
          :error="index === ingredients.length - 1 ? error : ''"
          @update:model-value="checkAutoAddIngredient"
        />

        <BaseInput
          v-model="item.amount"
          placeholder="Кількість"
          @update:model-value="checkAutoAddIngredient"
        />

        <button
          type="button"
          class="remove-ing-btn"
          :disabled="ingredients.length <= 1"
          aria-label="Видалити інгредієнт"
          @click="removeIngredient(index)"
        >
          <img :src="iconTrash" alt="" aria-hidden="true" class="remove-ing-icon" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ingredients-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ingredients-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-field-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
}

.section-field-hint {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.ingredients-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ingredient-pair-row {
  display: grid;
  grid-template-columns: 1fr 1fr 28px;
  gap: 12px;
  align-items: start;
}

.remove-ing-btn {
  width: 36px;
  height: 44px;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: background-color 0.2s;
}

.remove-ing-icon {
  width: 18px;
  height: 18px;
  opacity: 0.85;
  filter: var(--icon-filter);
  transition:
    opacity 0.2s,
    filter 0.2s;
}

.remove-ing-btn:hover:not(:disabled) {
  background-color: var(--danger-soft);
}

.remove-ing-btn:hover:not(:disabled) .remove-ing-icon {
  opacity: 1;
  filter: invert(39%) sepia(83%) saturate(2258%) hue-rotate(340deg) brightness(94%) contrast(92%);
}

.remove-ing-btn:disabled {
  background: transparent;
  cursor: not-allowed;
}

.remove-ing-btn:disabled .remove-ing-icon {
  opacity: 0.45;
}

@media (max-width: 768px) {
  .ingredient-pair-row {
    grid-template-columns: 1fr;
  }
}
</style>
