<script setup lang="ts">
import InfoCard from '../components/InfoCard.vue'
import SectionHeading from '../components/SectionHeading.vue'
import { organisation, programmes } from '../data/report'
</script>

<template>
  <section id="programmes" class="section" aria-labelledby="programmes-title">
    <div class="container">
      <SectionHeading
        id="programmes-title"
        number="08"
        eyebrow="Programmes"
        :title="programmes.title"
        :lead="programmes.lead"
      />

      <div class="programmes">
        <div class="partners" v-reveal>
          <p class="partners__title">{{ programmes.partnersTitle }}</p>
          <ul>
            <li v-for="partner in programmes.partners" :key="partner">{{ partner }}</li>
          </ul>
        </div>
        <div class="cards">
          <InfoCard
            v-for="(card, index) in programmes.cards"
            :key="card.title"
            :card="card"
            variant="outline"
            :delay="index * 80"
          />
        </div>
      </div>

      <ul class="logos" aria-label="Partenaires institutionnels">
        <li v-for="(logo, index) in programmes.logos" :key="logo.src" v-reveal="index * 80">
          <img :src="logo.src" :alt="logo.name" :width="logo.width" :height="logo.height" loading="lazy" />
        </li>
      </ul>
    </div>
  </section>

  <section id="organisation" class="section organisation" aria-labelledby="organisation-title">
    <div class="container">
      <SectionHeading
        id="organisation-title"
        number="09"
        eyebrow="Organisation"
        :title="organisation.title"
        :lead="organisation.lead"
      />

      <div class="organisation__layout">
        <ol class="pyramid">
          <li
            v-for="(level, index) in organisation.levels"
            :key="level.title"
            class="pyramid__level"
            :data-accent="level.accent"
            :style="{ '--level': index }"
            v-reveal="index * 140"
          >
            <h3>{{ level.title }}</h3>
            <p>{{ level.text }}</p>
          </li>
        </ol>

        <figure class="qr" v-reveal>
          <img
            :src="organisation.qr.src"
            :alt="organisation.qr.name"
            :width="organisation.qr.width"
            :height="organisation.qr.height"
            loading="lazy"
          />
          <figcaption>{{ organisation.qr.caption }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.programmes {
  display: grid;
  grid-template-columns: minmax(220px, 0.8fr) 2fr;
  gap: 1.25rem;
}

.partners {
  display: grid;
  place-content: center;
  gap: 1rem;
  padding: 2rem;
  border: 4px solid var(--mcn-yellow);
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  text-align: center;
}

.partners__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.3rem;
  text-transform: uppercase;
  color: #C8283A;
}

.partners ul {
  list-style: none;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.3rem;
  color: var(--c-brand-text);
}

.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.cards :deep(.card) {
  background: var(--c-surface);
}

.logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: clamp(1.5rem, 5vw, 4rem);
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding: clamp(1.5rem, 3vw, 2.2rem);
  border-radius: var(--radius-lg);
  background: var(--c-logo-tile);
  list-style: none;
}

.logos img {
  width: auto;
  max-width: 11rem;
  max-height: 5.5rem;
  object-fit: contain;
}

.organisation {
  background: var(--c-surface);
}

.organisation__layout {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
}

.pyramid {
  display: grid;
  gap: 0.6rem;
  padding: 0;
  list-style: none;
}

.pyramid__level {
  --inset: calc((3 - var(--level)) * 8%);
  display: grid;
  place-content: center;
  min-height: 6.5rem;
  padding: 1.2rem calc(var(--inset) + 1.5rem);
  text-align: center;
  color: #FFFFFF;
  background: var(--accent);
  clip-path: polygon(var(--inset) 0, calc(100% - var(--inset)) 0, calc(100% - var(--inset) + 4.5%) 100%, calc(var(--inset) - 4.5%) 100%);
}

.pyramid__level[data-accent='yellow'] {
  color: var(--mcn-navy);
}

.pyramid__level h3 {
  color: inherit;
  font-size: clamp(1rem, 1vw + 0.8rem, 1.35rem);
  font-weight: 800;
  text-transform: uppercase;
}

.pyramid__level p {
  margin-top: 0.3rem;
  font-weight: 600;
  font-size: 0.95rem;
}

.qr {
  margin: 0;
  padding: 1.2rem;
  border-radius: var(--radius);
  background: var(--c-logo-tile);
  text-align: center;
}

.qr img {
  width: 9rem;
  margin-inline: auto;
}

.qr figcaption {
  margin-top: 0.6rem;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--mcn-navy);
}

@media (max-width: 860px) {
  .programmes,
  .organisation__layout {
    grid-template-columns: 1fr;
  }

  .pyramid__level {
    --inset: calc((3 - var(--level)) * 4%);
  }
}

@media (max-width: 560px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
