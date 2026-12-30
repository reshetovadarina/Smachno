<script setup>
defineProps({
  label: {
    type: String,
    default: 'Завантажуємо рецепти…'
  },
  compact: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <div class="app-loader" :class="{ 'is-compact': compact }" role="status" aria-live="polite">
    <span class="loader-spinner" aria-hidden="true"></span>
    <span class="loader-text">{{ label }}</span>
  </div>
</template>

<style scoped>
.app-loader {
  width: 100%;
  min-height: 260px;
  padding: 48px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  text-align: center;
}

.app-loader.is-compact {
  min-height: auto;
  padding: 0 0 16px;
  flex-direction: row;
  justify-content: flex-start;
  gap: 10px;
}

.loader-spinner {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid var(--accent-soft);
  border-top-color: var(--accent-default);
  animation: spin 0.75s linear infinite;
}

.app-loader.is-compact .loader-spinner {
  width: 18px;
  height: 18px;
  border-width: 2px;
}

.loader-text {
  font-family: var(--font-text);
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-muted);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
