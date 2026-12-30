<script setup>
defineProps({
  steps: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <div class="details-steps-card">
    <h3 class="details-steps-title">Приготування</h3>

    <ol class="details-steps-list">
      <li v-for="(step, index) in steps" :key="index" class="details-step-item">
        <span class="details-step-num">{{ index + 1 }}</span>
        <span class="details-step-text">{{ step }}</span>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.details-steps-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 20px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.details-steps-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.details-steps-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.details-step-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.details-step-num {
  width: 26px;
  height: 26px;
  min-width: 26px;
  border-radius: 50%;
  background-color: var(--accent-soft);
  color: var(--accent-default);
  font-family: var(--font-text);
  font-size: 0.8rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.details-step-text {
  font-family: var(--font-text);
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-primary);
  margin: 0;
}

@media (max-width: 600px) {
  .details-steps-card {
    padding: 18px;
  }
}
</style>
