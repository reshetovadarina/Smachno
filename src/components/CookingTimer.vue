<script setup>
import { ref, computed, onUnmounted } from 'vue'

import iconPlay from '../icons/play.svg'
import iconPause from '../icons/pause.svg'
import iconReset from '../icons/reset.svg'

const props = defineProps({
  initialMinutes: {
    type: Number,
    default: 10
  }
})

const secondsLeft = ref(props.initialMinutes * 60)
const isRunning = ref(false)
let intervalId = null

const formattedTime = computed(() => {
  const minutes = Math.floor(secondsLeft.value / 60)
  const seconds = secondsLeft.value % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})

const startTimer = () => {
  if (isRunning.value || secondsLeft.value <= 0) return

  isRunning.value = true
  intervalId = setInterval(() => {
    console.log('тік')
    if (secondsLeft.value > 0) {
      secondsLeft.value--
    } else {
      pauseTimer()
    }
  }, 1000)
}

const pauseTimer = () => {
  isRunning.value = false
  if (intervalId !== null) {
    clearInterval(intervalId)
    intervalId = null
  }
}

const resetTimer = () => {
  pauseTimer()
  secondsLeft.value = props.initialMinutes * 60
}

onUnmounted(() => {
  pauseTimer()
})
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
      <button
        type="button"
        class="timer-btn timer-btn-primary"
        :disabled="isRunning || secondsLeft === 0"
        @click="startTimer"
      >
        <img :src="iconPlay" alt="" class="timer-btn-icon" />
        <span>Старт</span>
      </button>

      <button type="button" class="timer-btn" :disabled="!isRunning" @click="pauseTimer">
        <img :src="iconPause" alt="" class="timer-btn-icon" />
        <span>Пауза</span>
      </button>

      <button
        type="button"
        class="timer-btn"
        :disabled="!isRunning && secondsLeft === initialMinutes * 60"
        @click="resetTimer"
      >
        <img :src="iconReset" alt="" class="timer-btn-icon" />
        <span>Скинути</span>
      </button>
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

.timer-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-surface);
  color: var(--text-primary);
  font-family: var(--font-text);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.2s,
    opacity 0.2s;
}

.timer-btn:hover:not(:disabled) {
  background-color: var(--bg-subtle);
}

.timer-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.timer-btn-primary {
  background-color: var(--accent-default);
  color: var(--text-on-accent);
  border-color: var(--accent-default);
}

.timer-btn-primary:hover:not(:disabled) {
  background-color: var(--accent-hover);
}

.timer-btn-icon {
  width: 14px;
  height: 14px;
}

.timer-btn:not(.timer-btn-primary) .timer-btn-icon {
  filter: var(--icon-filter);
}
</style>
