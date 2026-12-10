<script setup lang="ts">
import InfoCard from '../components/InfoCard.vue'
import PhotoMosaic from '../components/PhotoMosaic.vue'
import SectionHeading from '../components/SectionHeading.vue'
import StatCounter from '../components/StatCounter.vue'
import YouTubeFacade from '../components/YouTubeFacade.vue'
import { conferences, themes } from '../data/report'
</script>

<template>
  <section id="evenements" class="section" aria-labelledby="themes-title">
    <div class="container">
      <SectionHeading id="themes-title" number="04" eyebrow="Événements" :title="themes.title" />

      <div class="cards">
        <InfoCard
          v-for="(card, index) in themes.cards"
          :key="card.title"
          :card="card"
          variant="top"
          :delay="index * 100"
        />
      </div>

      <div class="themes__band">
        <PhotoMosaic :photos="[themes.photos[0]!]" />
        <div class="themes__stat" v-reveal>
          <StatCounter :stat="themes.stat" size="xl" />
        </div>
        <PhotoMosaic :photos="[themes.photos[1]!]" />
      </div>

      <div class="themes__video">
        <YouTubeFacade :video="themes.video" />
      </div>
    </div>
  </section>

  <section class="section conferences" aria-labelledby="conferences-title">
    <span class="conferences__glow" aria-hidden="true" />
    <div class="container">
      <SectionHeading
        id="conferences-title"
        number="05"
        eyebrow="Idées & débats"
        :title="conferences.title"
        :lead="conferences.lead"
        tone="dark"
      />

      <div class="cards">
        <InfoCard
          v-for="(card, index) in conferences.cards"
          :key="card.title"
          :card="card"
          tone="dark"
          :delay="index * 100"
        />
      </div>

      <div class="conferences__media">
        <PhotoMosaic :photos="conferences.photos" />
        <YouTubeFacade :video="conferences.video" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 1.25rem;
}

.themes__band {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: clamp(1.25rem, 4vw, 3rem);
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.themes__stat {
  text-align: center;
}

.themes__stat :deep(.stat__value) {
  justify-content: center;
}

.themes__video {
  max-width: 46rem;
  margin: clamp(2.5rem, 5vw, 4rem) auto 0;
}

.conferences {
  overflow: hidden;
  color: #FFFFFF;
  background: var(--mcn-gradient-deep);
}

.conferences__glow {
  position: absolute;
  right: -12rem;
  top: -12rem;
  width: 32rem;
  height: 32rem;
  border-radius: 50%;
  background: var(--mcn-gradient-orb);
  opacity: 0.35;
  filter: blur(40px);
}

.conferences .container {
  position: relative;
}

.conferences__media {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.conferences__media :deep(.video__caption) {
  color: #D9CCFF;
}

.conferences__media :deep(.mosaic) {
  grid-template-columns: repeat(3, 1fr);
}

.conferences__media :deep(.mosaic__item) {
  aspect-ratio: 3 / 4;
}

@media (max-width: 860px) {
  .themes__band,
  .conferences__media {
    grid-template-columns: 1fr;
  }
}
</style>
