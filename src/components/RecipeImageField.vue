<script setup>
import { ref, computed, watch } from 'vue'
import BaseInput from './Base/BaseInput.vue'

const imageUrl = defineModel({ type: String, default: '' })
const emit = defineEmits(['validity-change'])

const imageLoadError = ref(false)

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

watch(
  [imageErrorText, canShowImagePreview],
  () => {
    emit('validity-change', {
      hasError: Boolean(imageErrorText.value),
      validImage: canShowImagePreview.value ? imageUrl.value.trim() : ''
    })
  },
  { immediate: true }
)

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
</script>

<template>
  <div class="image-field-wrapper">
    <BaseInput
      v-model="imageUrl"
      label="Фото страви (посилання або файл із пристрою, необов'язково)"
      placeholder="https://example.com"
      :error="imageErrorText"
    />

    <div class="image-upload-controls">
      <label class="upload-device-btn">
        <input type="file" accept="image/*" class="hidden-file-input" @change="handleFileSelect" />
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
</template>

<style scoped>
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
</style>
