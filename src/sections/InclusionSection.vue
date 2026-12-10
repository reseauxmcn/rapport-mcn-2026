<script setup lang="ts">
import InfoCard from '../components/InfoCard.vue'
import PhotoMosaic from '../components/PhotoMosaic.vue'
import SectionHeading from '../components/SectionHeading.vue'
import YouTubeFacade from '../components/YouTubeFacade.vue'
import { acces } from '../data/report'
</script>

<template>
  <section id="inclusion" class="section" aria-labelledby="inclusion-title">
    <div class="container">
      <SectionHeading id="inclusion-title" number="06" eyebrow="Inclusion" :title="acces.title" :lead="acces.lead" />

      <div class="cards">
        <InfoCard v-for="(card, index) in acces.cards" :key="card.title" :card="card" variant="dot" :delay="index * 80" />
      </div>

      <PhotoMosaic class="photos" :photos="acces.photos" />

      <div class="videos">
        <YouTubeFacade v-for="video in acces.videos" :key="video.id" :video="video" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

@media (max-width: 640px) {
  .cards {
    grid-template-columns: 1fr;
  }
}

.photos {
  margin-top: 1.5rem;
}

.photos :deep(.mosaic__item:nth-child(even)) {
  translate: 0 1.25rem;
}

.videos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: clamp(1.5rem, 3vw, 2.5rem);
  margin-top: clamp(3.5rem, 6vw, 5rem);
}
</style>
