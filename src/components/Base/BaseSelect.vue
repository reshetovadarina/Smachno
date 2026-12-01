<script setup>
import iconChevronDown from '../../icons/chevron-down.svg'

defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  ariaLabel: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    required: true
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="base-select-group">
    <label v-if="label" class="base-select-label">
      {{ label }}
    </label>

    <div class="base-select-wrapper">
      <select
        :value="modelValue"
        :disabled="disabled"
        :aria-label="ariaLabel || label"
        class="base-select-field"
        @change="$emit('update:modelValue', $event.target.value)"
      >
        <option v-if="placeholder" value="">
          {{ placeholder }}
        </option>

        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>

      <img :src="iconChevronDown" alt="" class="base-select-arrow" />
    </div>
  </div>
</template>

<style scoped>
.base-select-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.base-select-label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-primary);
}

.base-select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.base-select-field {
  width: 100%;
  padding: 12px 40px 12px 16px;
  font-family: var(--font-text);
  font-size: 0.95rem;
  color: var(--text-primary);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  outline: none;
  appearance: none;
  cursor: pointer;
  transition: border-color 0.2s;
}

.base-select-field:focus {
  border-color: var(--accent-default);
}

.base-select-field:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.base-select-arrow {
  position: absolute;
  right: 14px;
  width: 16px;
  height: 16px;
  pointer-events: none;
  opacity: 0.65;
  filter: var(--icon-filter);
}
</style>
