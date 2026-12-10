<script setup lang="ts">
import InfoCard from '../components/InfoCard.vue'
import PhotoMosaic from '../components/PhotoMosaic.vue'
import SectionHeading from '../components/SectionHeading.vue'
import YouTubeFacade from '../components/YouTubeFacade.vue'
import { entreprises } from '../data/report'
</script>

<template>
  <section id="entreprises" class="section entreprises" aria-labelledby="entreprises-title">
    <div class="container">
      <SectionHeading
        id="entreprises-title"
        number="07"
        eyebrow="Entreprises"
        :title="entreprises.title"
        :lead="entreprises.lead"
      />

      <div class="layout">
        <div class="cards">
          <InfoCard
            v-for="(card, index) in entreprises.cards"
            :key="card.title"
            :card="card"
            :delay="index * 80"
          />
        </div>
        <div class="media">
          <PhotoMosaic :photos="entreprises.photos" />
          <YouTubeFacade :video="entreprises.video" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.entreprises {
  background: var(--c-surface);
}

.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: start;
}

.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.cards > :last-child {
  grid-column: 1 / -1;
}

.media {
  display: grid;
  gap: 1.5rem;
}

.media :deep(.mosaic) {
  grid-template-columns: 1fr 1fr;
}

@media (max-width: 960px) {
  .layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
