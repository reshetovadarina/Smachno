<script setup>
import { ref, computed, watch } from 'vue'
import { categoryOptions, DRAFT_STORAGE_KEY } from '../data/constants.js'
import { validateRecipeForm, validateRecipeDraft } from '../utils/validation.js'
import BaseInput from './Base/BaseInput.vue'
import BaseSelect from './Base/BaseSelect.vue'
import BaseButton from './Base/BaseButton.vue'
import iconAlert from '../icons/alert-triangle.svg'
import iconTrash from '../icons/trash.svg'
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
const imageLoadError = ref(false)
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

watch(imageUrl, () => {
  imageLoadError.value = false
})

const isValidImageUrl = (value) => {
  const trimmed = String(value || '').trim()
  if (!trimmed) return false
  if (trimmed.startsWith('data:image/')) return true

  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

const canShowImagePreview = computed(() => isValidImageUrl(imageUrl.value) && !imageLoadError.value)

const imageErrorText = computed(() => {
  const trimmed = imageUrl.value.trim()
  if (!trimmed) return ''
  if (!isValidImageUrl(trimmed)) {
    return 'Вкажіть коректне посилання (http:// або https://) або оберіть файл із пристрою'
  }
  if (imageLoadError.value) {
    return 'Не вдалося завантажити зображення за цим посиланням'
  }
  return ''
})

const errorCount = computed(
  () => Object.values(errors.value).filter(Boolean).length + (imageErrorText.value ? 1 : 0)
)

const validationBannerText = computed(() => {
  const count = errorCount.value
  if (count === 1) return '1 поле'
  if (count >= 2 && count <= 4) return `${count} поля`
  return `${count} полів`
})

const handleFileSelect = (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const maxWidth = 640
      const scale = Math.min(1, maxWidth / img.width)
      canvas.width = img.width * scale
      canvas.height = img.height * scale

      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      imageLoadError.value = false
      imageUrl.value = canvas.toDataURL('image/jpeg', 0.8)
    }
    img.src = e.target.result
  }
  reader.readAsDataURL(file)
}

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

  if (!isValid || imageErrorText.value) return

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
    image: canShowImagePreview.value ? imageUrl.value.trim() : '',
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

      <div class="image-field-wrapper">
        <BaseInput
          v-model="imageUrl"
          label="Фото страви (посилання або файл із пристрою, необов'язково)"
          placeholder="https://example.com"
          :error="imageErrorText"
        />

        <div class="image-upload-controls">
          <label class="upload-device-btn">
            <input
              type="file"
              accept="image/*"
              class="hidden-file-input"
              @change="handleFileSelect"
            />
            Обрати фото з пристрою
          </label>

          <button v-if="imageUrl" type="button" class="remove-photo-btn" @click="imageUrl = ''">
            Прибрати фото
          </button>
        </div>

        <div v-if="canShowImagePreview" class="photo-preview-frame">
          <img
            :src="imageUrl.trim()"
            alt="Попередній перегляд страви"
            class="photo-preview-img"
            @error="imageLoadError = true"
          />
        </div>
      </div>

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

      <div class="ingredients-block">
        <div class="ingredients-top-row">
          <span class="section-field-label">Інгредієнти *</span>
          <span class="section-field-hint">Хоча б один інгредієнт</span>
        </div>

        <div class="ingredients-rows">
          <div v-for="(item, index) in ingredients" :key="item.id" class="ingredient-pair-row">
            <BaseInput
              v-model="item.name"
              :placeholder="
                index === ingredients.length - 1 ? 'Наприклад, борошно' : 'Назва продукту'
              "
              :error="index === ingredients.length - 1 ? errors.ingredients : ''"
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

.steps-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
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

.image-field-wrapper {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.image-upload-controls {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.upload-device-btn {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  font-family: var(--font-text);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-primary);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-default);
  border-radius: 10px;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background-color 0.2s;
}

.upload-device-btn:hover {
  border-color: var(--accent-default);
}

.hidden-file-input {
  display: none;
}

.remove-photo-btn {
  background: transparent;
  border: none;
  font-family: var(--font-text);
  font-size: 0.85rem;
  color: var(--danger-default);
  cursor: pointer;
  padding: 0;
}

.photo-preview-frame {
  width: 100%;
  height: 190px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border-default);
}

.photo-preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.photo-preview-error {
  margin: 6px 0 0;
  font-family: var(--font-text);
  font-size: 0.85rem;
  color: var(--accent-default);
}

@media (max-width: 768px) {
  .form-two-cols,
  .ingredient-pair-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .form-card {
    padding: 20px 16px;
  }

  .ingredient-row {
    flex-wrap: wrap;
    gap: 8px;
  }

  .ingredient-row input {
    flex: 1 1 100%;
  }

  .form-actions {
    flex-direction: column-reverse;
    width: 100%;
  }

  .form-actions button {
    width: 100%;
  }
}
</style>
