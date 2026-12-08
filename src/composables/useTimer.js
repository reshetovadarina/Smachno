import { ref, computed, watch, onUnmounted } from 'vue'

export function useTimer(initialMinutes) {
  const getInitialSeconds = () => {
    const mins = typeof initialMinutes === 'function' ? initialMinutes() : initialMinutes
    return Math.max(1, Number(mins) || 1) * 60
  }

  const secondsLeft = ref(getInitialSeconds())
  const isRunning = ref(false)
  let intervalId = null

  const clearTimer = () => {
    if (intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  const start = () => {
    if (isRunning.value || secondsLeft.value <= 0) return

    isRunning.value = true
    intervalId = setInterval(() => {
      if (secondsLeft.value > 0) {
        secondsLeft.value -= 1
      }
      if (secondsLeft.value <= 0) {
        isRunning.value = false
        clearTimer()
      }
    }, 1000)
  }

  const pause = () => {
    isRunning.value = false
    clearTimer()
  }

  const toggle = () => {
    if (isRunning.value) {
      pause()
    } else {
      start()
    }
  }

  const reset = () => {
    pause()
    secondsLeft.value = getInitialSeconds()
  }

  const formattedTime = computed(() => {
    const mins = Math.floor(secondsLeft.value / 60)
    const secs = secondsLeft.value % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  })

  const isFinished = computed(() => secondsLeft.value === 0)

  if (typeof initialMinutes === 'function') {
    watch(initialMinutes, () => {
      reset()
    })
  }

  onUnmounted(() => {
    clearTimer()
  })

  return {
    secondsLeft,
    formattedTime,
    isRunning,
    isFinished,
    start,
    pause,
    toggle,
    reset
  }
}
