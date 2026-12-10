<script setup lang="ts">
withDefaults(
  defineProps<{
    number: string
    eyebrow: string
    title: string
    lead?: string
    id: string
    tone?: 'light' | 'dark'
    align?: 'start' | 'center'
  }>(),
  { tone: 'light', align: 'start' },
)
</script>

<template>
  <header class="heading" :class="[`heading--${tone}`, `heading--${align}`]" v-reveal>
    <p class="heading__eyebrow">
      <span class="heading__number">{{ number }}</span>
      <span class="heading__bar" aria-hidden="true" />
      {{ eyebrow }}
    </p>
    <h2 :id="id" class="heading__title">{{ title }}</h2>
    <p v-if="lead" class="heading__lead">{{ lead }}</p>
  </header>
</template>

<style scoped>
.heading {
  max-width: 52rem;
  margin-bottom: clamp(2.2rem, 4vw, 3.5rem);
}

.heading--center {
  margin-inline: auto;
  text-align: center;
}

.heading__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c-brand-text);
  margin-bottom: 1rem;
}

.heading__number {
  font-variant-numeric: tabular-nums;
}

.heading__bar {
  width: 3rem;
  height: 4px;
  border-radius: 4px;
  background: var(--mcn-gradient-logo);
}

.heading__title {
  font-size: var(--fs-h2);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.01em;
}

.heading__lead {
  margin-top: 1rem;
  font-size: var(--fs-lead);
  font-weight: 600;
  color: var(--c-brand-text);
}

.heading--dark .heading__title {
  color: #FFFFFF;
}

.heading--dark .heading__eyebrow,
.heading--dark .heading__lead {
  color: #D9CCFF;
}
</style>
