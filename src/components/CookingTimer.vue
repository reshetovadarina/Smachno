<script setup>
import BaseButton from './Base/BaseButton.vue'
import { useTimer } from '../composables/useTimer.js'

import iconPlay from '../icons/play.svg'
import iconPause from '../icons/pause.svg'
import iconReset from '../icons/reset.svg'

const props = defineProps({
  initialMinutes: {
    type: Number,
    default: 20
  }
})

const { secondsLeft, formattedTime, isRunning, start, pause, reset } = useTimer(
  () => props.initialMinutes
)
</script>

<template>
  <div class="cooking-timer">
    <div class="timer-header">
      <span class="timer-label">Таймер приготування</span>
      <span v-if="secondsLeft === 0" class="timer-done-badge">Час вийшов!</span>
    </div>

    <div class="timer-display" :class="{ 'is-finished': secondsLeft === 0 }">
      {{ formattedTime }}
    </div>

    <div class="timer-controls">
      <BaseButton
        variant="primary"
        label="Старт"
        :icon="iconPlay"
        :disabled="isRunning || secondsLeft === 0"
        @click="start"
      />

      <BaseButton
        variant="secondary"
        label="Пауза"
        :icon="iconPause"
        :disabled="!isRunning"
        @click="pause"
      />

      <BaseButton
        variant="secondary"
        label="Скинути"
        :icon="iconReset"
        :disabled="!isRunning && secondsLeft === initialMinutes * 60"
        @click="reset"
      />
    </div>
  </div>
</template>

<style scoped>
.cooking-timer {
  background-color: var(--bg-surface);
  border: 1.5px solid var(--accent-default);
  border-radius: 16px;
  padding: 20px 24px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.timer-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.timer-label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
}

.timer-done-badge {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 9999px;
  background-color: var(--veg-soft);
  color: var(--veg-default);
}

.timer-display {
  font-family: var(--font-display);
  font-size: 2.35rem;
  font-weight: 700;
  color: var(--accent-default);
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.timer-controls {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
