<script setup>
import { ref, computed, watch } from 'vue'
import { categoryOptions, DRAFT_STORAGE_KEY } from '../data/constants.js'
import { validateRecipeForm, validateRecipeDraft } from '../utils/validation.js'
import BaseInput from './Base/BaseInput.vue'
import BaseSelect from './Base/BaseSelect.vue'
import BaseButton from './Base/BaseButton.vue'
import RecipeImageField from './RecipeImageField.vue'
import RecipeIngredientsField from './RecipeIngredientsField.vue'
import iconAlert from '../icons/alert-triangle.svg'
import iconPlus from '../icons/plus.svg'

defineProps({
  isSubmitting: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['add-recipe', 'cancel'])

const savedDraft = validateRecipeDraft(localStorage.getItem(DRAFT_STORAGE_KEY))

const title = ref(savedDraft.title || '')
const imageUrl = ref(savedDraft.imageUrl || '')
const imageState = ref({ hasError: false, validImage: '' })
const category = ref(savedDraft.category || 'Сніданок')
const cookingTime = ref(savedDraft.cookingTime ?? 0)
const isVegetarian = ref(savedDraft.isVegetarian ?? true)
const stepsText = ref(savedDraft.stepsText || '')

const ingredients = ref(
  Array.isArray(savedDraft.ingredients) && savedDraft.ingredients.length > 0
    ? savedDraft.ingredients
    : [{ id: 1, name: '', amount: '' }]
)

const errors = ref({
  title: '',
  cookingTime: '',
  ingredients: ''
})

const errorCount = computed(
  () => Object.values(errors.value).filter(Boolean).length + (imageState.value.hasError ? 1 : 0)
)

const validationBannerText = computed(() => {
  const count = errorCount.value
  if (count === 1) return '1 поле'
  if (count >= 2 && count <= 4) return `${count} поля`
  return `${count} полів`
})

const parseAmount = (rawAmount) => {
  const trimmed = String(rawAmount).trim()
  if (!trimmed) return { amountPerPortion: 1, unit: 'шт.' }

  const match = trimmed.match(/^([\d.,]+)\s*(.*)$/)
  if (match) {
    return {
      amountPerPortion: Number(match[1].replace(',', '.')) || 1,
      unit: match[2].trim() || 'г'
    }
  }
  return { amountPerPortion: 1, unit: trimmed }
}

const handleCancel = () => {
  localStorage.removeItem(DRAFT_STORAGE_KEY)
  emit('cancel')
}

const handleSubmit = () => {
  const {
    errors: validationErrors,
    isValid,
    filledIngredients
  } = validateRecipeForm({
    title: title.value,
    cookingTime: cookingTime.value,
    ingredients: ingredients.value
  })

  errors.value = validationErrors

  if (!isValid || imageState.value.hasError) return

  const parsedIngredients = filledIngredients.map((item, idx) => {
    const { amountPerPortion, unit } = parseAmount(item.amount)
    return {
      id: idx + 1,
      name: item.name.trim(),
      amountPerPortion,
      unit
    }
  })

  const parsedSteps = stepsText.value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const newRecipe = {
    id: `custom-${Date.now()}`,
    isCustom: true,
    title: title.value.trim(),
    category: category.value,
    cookingTime: Number(cookingTime.value),
    ingredientsCount: parsedIngredients.length,
    image: imageState.value.validImage,
    isVegetarian: isVegetarian.value,
    ingredients: parsedIngredients,
    steps:
      parsedSteps.length > 0
        ? parsedSteps
        : ['Підготуйте інгредієнти та приготуйте страву до готовності.']
  }

  localStorage.removeItem(DRAFT_STORAGE_KEY)
  emit('add-recipe', newRecipe)
}

watch(
  [title, imageUrl, category, cookingTime, isVegetarian, ingredients, stepsText],
  () => {
    localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        title: title.value,
        imageUrl: imageUrl.value,
        category: category.value,
        cookingTime: cookingTime.value,
        isVegetarian: isVegetarian.value,
        ingredients: ingredients.value,
        stepsText: stepsText.value
      })
    )
  },
  { deep: true }
)
</script>

<template>
  <section class="add-recipe-page">
    <div class="add-recipe-header">
      <h1 class="add-recipe-title">Додати свій рецепт</h1>
      <p class="add-recipe-subtitle">
        Свої рецепти показуються в каталозі поряд із рецептами з TheMealDB.
      </p>
    </div>

    <div v-if="errorCount > 0" class="validation-banner">
      <img :src="iconAlert" alt="" aria-hidden="true" class="validation-banner-icon" />
      <span>Перевірте {{ validationBannerText }}, щоб зберегти рецепт</span>
    </div>

    <form class="form-single-card" @submit.prevent="handleSubmit">
      <BaseInput
        v-model="title"
        label="Назва рецепта *"
        placeholder="Наприклад, борщ"
        :error="errors.title"
      />

      <RecipeImageField v-model="imageUrl" @validity-change="imageState = $event" />

      <div class="form-two-cols">
        <BaseSelect v-model="category" label="Категорія" :options="categoryOptions" />

        <BaseInput
          v-model="cookingTime"
          type="number"
          label="Час приготування, хв *"
          placeholder="0"
          :error="errors.cookingTime"
        />
      </div>

      <label class="veg-checkbox-label">
        <input v-model="isVegetarian" type="checkbox" class="veg-checkbox-input" />
        <span>Вегетаріанська страва</span>
      </label>

      <RecipeIngredientsField v-model="ingredients" :error="errors.ingredients" />

      <div class="steps-block">
        <label class="section-field-label" for="steps-area"> Кроки приготування </label>
        <textarea
          id="steps-area"
          v-model="stepsText"
          rows="4"
          class="steps-textarea"
          placeholder="Кожен крок з нового рядка"
        ></textarea>
        <span class="section-field-hint">Кожен рядок стане окремим кроком</span>
      </div>

      <div class="form-actions-row">
        <BaseButton
          variant="ghost"
          label="Скасувати"
          :disabled="isSubmitting"
          @click="handleCancel"
        />
        <BaseButton
          type="submit"
          variant="primary"
          :icon="iconPlus"
          :label="isSubmitting ? 'Зберігаємо…' : 'Зберегти рецепт'"
          :disabled="isSubmitting"
        />
      </div>
    </form>
  </section>
</template>

<style scoped>
.add-recipe-page {
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.add-recipe-header {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.add-recipe-title {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.add-recipe-subtitle {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.validation-banner {
  background-color: var(--danger-soft);
  color: var(--danger-default);
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 0.9rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
}

.validation-banner-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  filter: invert(39%) sepia(83%) saturate(2258%) hue-rotate(340deg) brightness(94%) contrast(92%);
}

.form-single-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 20px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-two-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.veg-checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.92rem;
  color: var(--text-primary);
  cursor: pointer;
  user-select: none;
}

.veg-checkbox-input {
  width: 18px;
  height: 18px;
  accent-color: var(--veg-default);
  border-radius: 4px;
  cursor: pointer;
}

.steps-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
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

.steps-textarea {
  width: 100%;
  padding: 12px 16px;
  font-family: var(--font-text);
  font-size: 0.95rem;
  color: #241911;
  background-color: #ffffff;
  border: 1px solid var(--border-default);
  border-radius: 12px;
  outline: none;
  resize: vertical;
  transition: border-color 0.2s;
}

.steps-textarea::placeholder {
  color: #706256;
}

.steps-textarea:focus {
  border-color: var(--accent-default);
}

.form-actions-row {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

@media (max-width: 768px) {
  .form-two-cols {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .form-single-card {
    padding: 20px 16px;
  }

  .form-actions-row {
    flex-direction: column-reverse;
    width: 100%;
  }

  .form-actions-row :deep(button) {
    width: 100%;
  }
}
</style>
