<script setup lang="ts">
import SectionHeading from '../components/SectionHeading.vue'
import { missions } from '../data/report'
</script>

<template>
  <section id="missions" class="section missions" aria-labelledby="missions-title">
    <div class="container">
      <SectionHeading id="missions-title" number="01" eyebrow="Nos missions" :title="missions.title" />

      <ol class="pillars">
        <li
          v-for="(pillar, index) in missions.pillars"
          :key="pillar.title"
          class="pillar"
          :data-accent="pillar.accent"
          v-reveal="index * 100"
        >
          <span class="pillar__dot" aria-hidden="true" />
          <h3 class="pillar__title">{{ pillar.title }}</h3>
          <ul class="pillar__list">
            <li v-for="item in pillar.items" :key="item">{{ item }}</li>
          </ul>
        </li>
      </ol>

      <p class="missions__conclusion" v-reveal>{{ missions.conclusion }}</p>
    </div>
  </section>
</template>

<style scoped>
.pillars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
  gap: 1.25rem;
  padding: 0;
  list-style: none;
  counter-reset: pillar;
}

.pillar {
  position: relative;
  padding: 1.8rem 1.6rem 2rem;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  transition: transform 0.35s var(--ease-out), box-shadow 0.35s;
}

.pillar:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lift);
}

.pillar::after {
  content: '';
  position: absolute;
  right: -2.5rem;
  bottom: -2.5rem;
  width: 7rem;
  height: 7rem;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.1;
  transition: transform 0.5s var(--ease-out);
}

.pillar:hover::after {
  transform: scale(1.6);
}

.pillar__dot {
  display: block;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--accent);
}

.pillar__title {
  margin-top: 1.3rem;
  font-size: 1.35rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.pillar__list {
  list-style: none;
  margin-top: 0.8rem;
  display: grid;
  gap: 0.3rem;
  font-weight: 600;
  color: var(--c-text);
}

.missions__conclusion {
  margin-top: 2.8rem;
  font-family: var(--font-display);
  font-size: var(--fs-lead);
  font-weight: 700;
  color: var(--c-brand-text);
  text-align: center;
}
</style>
