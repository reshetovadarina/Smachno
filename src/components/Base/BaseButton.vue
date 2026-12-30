<script setup>
defineProps({
  label: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'button'
  },
  variant: {
    type: String,
    default: 'secondary',
    validator: (val) => ['primary', 'secondary', 'ghost'].includes(val)
  },
  size: {
    type: String,
    default: 'md',
    validator: (val) => ['sm', 'md', 'lg'].includes(val)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  heartActive: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="base-btn"
    :class="[`variant-${variant}`, `size-${size}`]"
  >
    <img
      v-if="icon"
      :src="icon"
      alt=""
      aria-hidden="true"
      class="base-btn-icon"
      :class="{
        'is-primary-icon': variant === 'primary' && !heartActive,
        'is-heart-active': heartActive
      }"
    />
    <span v-if="label">{{ label }}</span>
  </button>
</template>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--font-text);
  font-size: 14px;
  font-weight: 500;
  border-radius: 12px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    opacity 0.2s;
  border: 1px solid transparent;
}

.base-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.size-sm {
  padding: 6px 12px;
  font-size: 0.8rem;
  border-radius: 8px;
}

.size-md {
  padding: 9px 18px;
  font-size: 0.9rem;
}

.size-lg {
  padding: 12px 24px;
  font-size: 1rem;
}

.variant-primary {
  background-color: var(--accent-default);
  color: var(--text-on-accent);
  border-color: var(--accent-default);
}

.variant-primary:hover:not(:disabled) {
  background-color: var(--accent-hover);
  border-color: var(--accent-hover);
}

.variant-secondary {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border-color: var(--border-default);
}

.variant-secondary:hover:not(:disabled) {
  background-color: var(--bg-subtle);
}

.variant-ghost {
  background-color: transparent;
  color: var(--text-primary);
}

.variant-ghost:hover:not(:disabled) {
  background-color: var(--bg-subtle);
}

.base-btn-icon {
  width: 14px;
  height: 14px;
  filter: var(--icon-filter);
}
.is-primary-icon {
  filter: brightness(0) invert(1);
}

.is-dark-icon {
  filter: brightness(0);
}

.is-heart-active {
  filter: invert(39%) sepia(83%) saturate(2258%) hue-rotate(340deg) brightness(94%) contrast(92%);
}
</style>
