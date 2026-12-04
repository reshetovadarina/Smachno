<script setup>
import { onMounted, onUnmounted } from 'vue'
import iconClose from '../../icons/close.svg'

const emit = defineEmits(['close'])

const handleKeydown = (event) => {
  if (event.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="base-modal-backdrop" @click.self="$emit('close')">
    <div class="base-modal-card" role="dialog" aria-modal="true">
      <div class="base-modal-header">
        <div class="base-modal-header-content">
          <slot name="header" />
        </div>

        <button
          type="button"
          class="base-modal-close-btn"
          aria-label="Закрити вікно"
          @click="$emit('close')"
        >
          <img :src="iconClose" alt="Закрити" class="base-modal-close-icon" />
        </button>
      </div>

      <div class="base-modal-body">
        <slot />
      </div>

      <div v-if="$slots.footer" class="base-modal-footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>
<style scoped>
.base-modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(28, 23, 20, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1000;
}

.base-modal-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 20px;
  width: 100%;
  max-width: 580px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.22);
}

.base-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 24px 28px 16px;
}

.base-modal-header-content {
  flex: 1;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.25;
}

.base-modal-close-btn {
  background: transparent;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0.65;
  transition:
    background-color 0.2s,
    opacity 0.2s;
}

.base-modal-close-btn:hover {
  opacity: 1;
  background-color: var(--bg-subtle);
}

.base-modal-close-icon {
  width: 18px;
  height: 18px;
  filter: var(--icon-filter);
}

.base-modal-body {
  padding: 0 28px 24px;
  overflow-y: auto;
  font-family: var(--font-text);
  color: var(--text-primary);
}

.base-modal-footer {
  padding: 16px 28px;
  border-top: 1px solid var(--border-default);
  background-color: var(--bg-surface);
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
}
</style>
