<script setup lang="ts">
import { ref } from 'vue'
import type { Stat } from '../data/report'
import { formatNumber, useCountUp } from '../composables/useCountUp'

const props = withDefaults(defineProps<{ stat: Stat; size?: 'md' | 'xl'; tone?: 'light' | 'dark' }>(), {
  size: 'md',
  tone: 'light',
})

const root = ref<HTMLElement | null>(null)
const display = useCountUp(props.stat.value, root)
</script>

<template>
  <div ref="root" class="stat" :class="[`stat--${size}`, `stat--${tone}`]" :data-accent="stat.accent">
    <p class="stat__value">
      <span v-if="stat.prefix" class="stat__prefix">{{ stat.prefix }}</span>
      <span class="stat__number">{{ formatNumber(display) }}</span>
      <span v-if="stat.suffix" class="stat__prefix">{{ stat.suffix }}</span>
    </p>
    <p class="stat__label">{{ stat.label }}</p>
    <p v-if="stat.detail" class="stat__detail">{{ stat.detail }}</p>
  </div>
</template>

<style scoped>
.stat__value {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.15em;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--fs-stat);
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--accent-text);
}

.stat--xl .stat__value {
  font-size: clamp(4rem, 9vw, 7.5rem);
}

.stat__prefix {
  font-size: 0.5em;
  letter-spacing: 0;
}

.stat__number {
  font-variant-numeric: tabular-nums;
}

.stat__label {
  margin-top: 0.45rem;
  font-weight: 700;
  color: var(--c-heading);
}

.stat__detail {
  font-size: 0.875rem;
  color: var(--c-text-soft);
}

.stat--dark .stat__value {
  color: var(--accent);
}

.stat--dark .stat__label {
  color: #FFFFFF;
}

.stat--dark .stat__detail {
  color: #CFC8EA;
}
</style>
