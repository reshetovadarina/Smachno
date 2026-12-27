<script setup>
import iconLeaf from '../icons/leaf.svg'
import iconClock from '../icons/clock.svg'
import iconList from '../icons/list.svg'

defineProps({
  recipe: { type: Object, required: true },
  portions: { type: Number, default: 2 }
})

defineEmits(['select-recipe'])
</script>
<template>
  <section
    class="hero-recipe-banner"
    role="button"
    tabindex="0"
    @click="$emit('select-recipe', recipe)"
    @keydown.enter="$emit('select-recipe', recipe)"
  >
    <div class="hero-media">
      <img v-if="recipe.image" :src="recipe.image" :alt="recipe.title" />
    </div>

    <div class="hero-content">
      <div class="badge-row">
        <span class="category-badge-pill hero-badge-day">Рецепт дня</span>
        <span v-if="recipe.isVegetarian" class="category-badge-pill type-veg">
          <img :src="iconLeaf" alt="" class="icon-leaf" />
          Вегетаріанська
        </span>
      </div>

      <h1 class="hero-title">{{ recipe.title }}</h1>
      <p class="hero-desc">
        {{
          recipe.description || recipe.steps?.[0] || 'Смачна домашня страва з простих інгредієнтів.'
        }}
      </p>

      <div class="hero-meta-row">
        <span class="meta-item">
          <img :src="iconClock" alt="" class="icon-clock" />
          {{ recipe.cookingTime }} хв
        </span>
        <span class="meta-item">
          <img :src="iconList" alt="" class="icon-list" />
          {{ recipe.ingredientsCount }} інгредієнтів
        </span>
        <span class="meta-item">{{ portions }} порц.</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-recipe-banner {
  display: grid;
  grid-template-columns: 44% 1fr;
  background-color: var(--accent-soft);
  border-radius: 20px;
  overflow: hidden;
  width: 100%;
  margin-bottom: 56px;
  min-height: 300px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.hero-recipe-banner:hover {
  transform: translateY(-2px);
  border-color: var(--accent-default);
}

.hero-media {
  position: relative;
  background: linear-gradient(135deg, var(--image-placeholder-a), var(--image-placeholder-b));
  min-height: 260px;
}

.hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-content {
  padding: 40px 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 14px;
}

.hero-badge-day {
  background-color: var(--hero-badge-bg);
  color: var(--hero-badge-color);
}

.hero-title {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.hero-desc {
  font-family: var(--font-text);
  font-size: 16px;
  font-weight: 400;
  color: var(--text-muted);
  max-width: 520px;
  line-height: 1.5;
}

.hero-meta-row {
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-top: 4px;
}

@media (max-width: 1024px) {
  .hero-recipe-banner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hero-recipe-banner {
    flex-direction: column;
    padding: 0;
    overflow: hidden;
  }

  .hero-media {
    width: 100%;
    height: 200px;
    flex: none;
  }

  .hero-content {
    padding: 18px 16px;
  }

  .hero-title {
    font-size: 1.5rem;
    line-height: 1.25;
  }

  .hero-meta-row {
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
