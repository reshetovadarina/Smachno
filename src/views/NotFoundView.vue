<script setup>
import BaseButton from '../components/Base/BaseButton.vue'
import iconUtensils from '../icons/utensils.svg'

defineOptions({
  inheritAttrs: false
})
</script>

<template>
  <section class="not-found-section">
    <div class="not-found-content">
      <div class="not-found-icon-circle" aria-hidden="true">
        <img :src="iconUtensils" alt="" class="not-found-icon" />
      </div>

      <div class="not-found-code">404</div>

      <h1 class="not-found-title">Ой, цю сторінку вже хтось з’їв</h1>
      <p class="not-found-desc">
        Можливо, рецепт видалили або в адресі закралася помилка.<br />
        Повернімося до каталогу — там ще багато смачного.
      </p>

      <div class="not-found-actions">
        <BaseButton variant="primary" label="+ До каталогу" @click="$router.push('/')" />
        <BaseButton
          variant="secondary"
          label="+ Додати свій рецепт"
          @click="$router.push('/add')"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found-section {
  min-height: 72vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
}

.not-found-content {
  max-width: 520px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.not-found-icon-circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background-color: var(--accent-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.not-found-icon {
  width: 28px;
  height: 28px;
  filter: invert(39%) sepia(83%) saturate(2258%) hue-rotate(340deg) brightness(94%) contrast(92%);
}

.not-found-code {
  font-family: var(--font-display);
  font-size: 6rem;
  font-weight: 700;
  line-height: 1;
  color: var(--accent-default);
  letter-spacing: -0.02em;
}

.not-found-title {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 4px 0 0;
}

.not-found-desc {
  font-family: var(--font-text);
  font-size: 0.95rem;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 12px;
}

.not-found-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
