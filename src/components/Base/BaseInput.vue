<script setup>
import { useTemplateRef } from 'vue'
import iconClose from '../../icons/close.svg'

defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  clearable: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])

const inputRef = useTemplateRef('inputRef')

const focus = () => {
  inputRef.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <div class="base-input-group">
    <label v-if="label" class="base-input-label">
      {{ label }}
    </label>

    <div class="base-input-wrapper">
      <img v-if="icon" :src="icon" alt="" class="base-input-icon-left" />

      <input
        ref="inputRef"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        class="base-input-field"
        :class="{
          'has-left-icon': icon,
          'has-clear-btn': clearable && modelValue,
          'has-error': error
        }"
        @input="$emit('update:modelValue', $event.target.value)"
      />

      <button
        v-if="clearable && modelValue"
        type="button"
        class="base-input-clear"
        aria-label="Очистити поле"
        @click="$emit('update:modelValue', '')"
      >
        <img :src="iconClose" alt="" class="base-input-icon-close" />
      </button>
    </div>
    <span v-if="error" class="base-input-error-text">{{ error }}</span>
  </div>
</template>
<style scoped>
.base-input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.base-input-label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-primary);
}

.base-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.base-input-icon-left {
  position: absolute;
  left: 16px;
  width: 18px;
  height: 18px;
  pointer-events: none;
  opacity: 0.55;
}

.base-input-field {
  width: 100%;
  padding: 12px 16px;
  font-family: var(--font-text);
  font-size: 0.95rem;
  color: #241911;
  background-color: #ffffff;
  border: 1px solid var(--border-default);
  border-radius: 12px;
  outline: none;
  transition: border-color 0.2s;
}

.base-input-field.has-left-icon {
  padding-left: 44px;
}

.base-input-field.has-clear-btn {
  padding-right: 40px;
}

.base-input-field::placeholder {
  color: #706256;
}

.base-input-field:focus {
  border-color: var(--accent-default);
}

.base-input-field:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.base-input-clear {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  opacity: 0.6;
}

.base-input-clear:hover {
  opacity: 1;
  background-color: #f2ebe1;
}

.base-input-icon-close {
  width: 16px;
  height: 16px;
}

.base-input-field.has-error {
  border-color: var(--danger-default);
}

.base-input-error-text {
  font-size: 0.78rem;
  color: var(--danger-default);
}
</style>
