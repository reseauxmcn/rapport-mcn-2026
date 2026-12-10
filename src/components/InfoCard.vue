<script setup lang="ts">
import type { Card } from '../data/report'

withDefaults(
  defineProps<{
    card: Card
    variant?: 'side' | 'top' | 'dot' | 'outline'
    delay?: number
    tone?: 'light' | 'dark'
  }>(),
  { variant: 'side', delay: 0, tone: 'light' },
)
</script>

<template>
  <article class="card" :class="[`card--${variant}`, `card--${tone}`]" :data-accent="card.accent" v-reveal="delay">
    <span v-if="variant === 'dot'" class="card__dot" aria-hidden="true" />
    <div class="card__body">
      <h3 class="card__title">{{ card.title }}</h3>
      <ul v-if="card.items" class="card__list">
        <li v-for="item in card.items" :key="item">{{ item }}</li>
      </ul>
      <p v-if="card.text" class="card__text">{{ card.text }}</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  gap: 1rem;
  height: 100%;
  padding: 1.6rem 1.6rem 1.7rem;
  background: var(--c-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lift);
}

.card--side {
  border-left: 6px solid var(--accent);
}

.card--top {
  border-top: 8px solid var(--accent);
  border-radius: 6px 6px var(--radius) var(--radius);
}

.card--outline {
  box-shadow: none;
  border: 2px solid var(--accent);
}

.card__dot {
  flex: none;
  width: 1.6rem;
  height: 1.6rem;
  margin-top: 0.1rem;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 18%, transparent);
}

.card__title {
  font-size: var(--fs-h3);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.01em;
}

.card--outline .card__title {
  color: var(--accent-text);
}

.card__list {
  list-style: none;
  margin-top: 0.85rem;
  display: grid;
  gap: 0.35rem;
}

.card__list li {
  position: relative;
  padding-left: 1.1rem;
}

.card__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.62em;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: var(--accent);
}

.card__text {
  margin-top: 0.75rem;
  color: var(--c-text-soft);
}

.card--dark {
  background: rgb(255 255 255 / 0.07);
  border-color: var(--accent);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.1);
  backdrop-filter: blur(6px);
}

.card--dark .card__title {
  color: #FFFFFF;
}

.card--dark .card__list,
.card--dark .card__text {
  color: #E4E0F5;
}
</style>
