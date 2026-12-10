<script setup lang="ts">
import SectionHeading from '../components/SectionHeading.vue'
import { partenaires, reconnaissance } from '../data/report'
</script>

<template>
  <section id="partenaires" class="section" aria-labelledby="partenaires-title">
    <div class="container">
      <SectionHeading
        id="partenaires-title"
        number="11"
        eyebrow="Réseau"
        :title="partenaires.title"
        :lead="partenaires.lead"
      />

      <ul class="wall">
        <li v-for="(logo, index) in partenaires.logos" :key="logo.src" class="wall__item" v-reveal="(index % 5) * 60">
          <img :src="logo.src" :alt="logo.name" :width="logo.width" :height="logo.height" loading="lazy" />
        </li>
      </ul>
    </div>
  </section>

  <section id="reconnaissance" class="section reconnaissance" aria-labelledby="reconnaissance-title">
    <div class="container">
      <SectionHeading
        id="reconnaissance-title"
        number="12"
        eyebrow="Rayonnement"
        :title="reconnaissance.title"
        :lead="reconnaissance.lead"
      />

      <ul class="awards">
        <li v-for="(item, index) in reconnaissance.items" :key="item.title" class="award" v-reveal="index * 120">
          <div class="award__logo">
            <img
              :src="item.logo.src"
              :alt="item.logo.name"
              :width="item.logo.width"
              :height="item.logo.height"
              loading="lazy"
            />
          </div>
          <h3 class="award__title">{{ item.title }}</h3>
          <p class="award__text">{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.wall {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.9rem;
  list-style: none;
}

.wall__item {
  position: relative;
  flex: 0 1 min(11rem, calc(50% - 0.45rem));
  height: 7.5rem;
  border-radius: var(--radius-sm);
  background: var(--c-logo-tile);
  box-shadow: var(--shadow-card);
  transition: transform 0.3s var(--ease-out), box-shadow 0.3s;
}

.wall__item:hover {
  transform: translateY(-4px) scale(1.03);
  box-shadow: var(--shadow-lift);
}

.wall__item img {
  position: absolute;
  inset: 1rem;
  width: calc(100% - 2rem);
  height: calc(100% - 2rem);
  object-fit: contain;
}

.reconnaissance {
  background: var(--c-surface);
}

.awards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 1.25rem;
  list-style: none;
}

.award {
  position: relative;
  padding: 2rem 1.8rem;
  border-radius: var(--radius-lg);
  background: var(--c-bg);
  text-align: center;
  overflow: hidden;
}

.award::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 6px;
  background: var(--mcn-gradient-logo);
}

.award__logo {
  display: grid;
  place-items: center;
  height: 8.5rem;
}

.award__logo img {
  width: auto;
  max-width: 12rem;
  max-height: 8.5rem;
  object-fit: contain;
  border-radius: var(--radius-sm);
  background: var(--c-logo-plate);
}

.award__title {
  margin-top: 1.3rem;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--c-brand-text);
}

.award__text {
  margin-top: 0.5rem;
  color: var(--c-text-soft);
}
</style>
