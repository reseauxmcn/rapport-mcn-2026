<script setup lang="ts">
import SectionHeading from '../components/SectionHeading.vue'
import StatCounter from '../components/StatCounter.vue'
import { chiffres } from '../data/report'
</script>

<template>
  <section id="chiffres" class="section chiffres" aria-labelledby="chiffres-title">
    <!-- Motif décoratif : alt vide volontaire (WCAG), ignoré par les lecteurs d'écran -->
    <img class="chiffres__motif" src="/images/motif-mcn.webp" alt="" aria-hidden="true" width="1000" height="846" loading="lazy" />
    <div class="container">
      <SectionHeading
        id="chiffres-title"
        number="10"
        eyebrow="Bilan"
        :title="chiffres.title"
        :lead="chiffres.lead"
        tone="dark"
      />

      <ul class="grid">
        <li v-for="(stat, index) in chiffres.stats" :key="stat.label" class="tile" v-reveal="(index % 3) * 90">
          <StatCounter :stat="stat" tone="dark" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.chiffres {
  overflow: hidden;
  background: var(--c-deep);
}

.chiffres__motif {
  position: absolute;
  right: -6rem;
  bottom: -4rem;
  width: min(42rem, 70vw);
  opacity: 0.16;
  pointer-events: none;
}

.chiffres .container {
  position: relative;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  list-style: none;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

.tile {
  padding: 1.8rem 1.6rem;
  border-radius: var(--radius);
  background: rgb(255 255 255 / 0.06);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.1);
  backdrop-filter: blur(4px);
  transition: background 0.3s, transform 0.35s var(--ease-out);
}

.tile:hover {
  background: rgb(255 255 255 / 0.1);
  transform: translateY(-4px);
}

.tile :deep(.stat__value) {
  font-size: clamp(2.4rem, 3vw + 1rem, 3.4rem);
}

/* Accents plus clairs sur fond sombre pour garder un bon contraste */
.tile :deep([data-accent='violet']) {
  --accent: #A994FF;
}

.tile :deep([data-accent='magenta']) {
  --accent: #F25FC7;
}
</style>
