<script setup lang="ts">
import PhotoMosaic from '../components/PhotoMosaic.vue'
import SectionHeading from '../components/SectionHeading.vue'
import StatCounter from '../components/StatCounter.vue'
import YouTubeFacade from '../components/YouTubeFacade.vue'
import { scolaire } from '../data/report'
</script>

<template>
  <section id="scolaire" class="section scolaire" aria-labelledby="scolaire-title">
    <div class="container">
      <SectionHeading id="scolaire-title" number="03" eyebrow="Scolaire" :title="scolaire.title" :lead="scolaire.lead" />

      <ol class="steps">
        <li
          v-for="(step, index) in scolaire.steps"
          :key="step.title"
          class="step"
          :data-accent="step.accent"
          v-reveal="index * 120"
        >
          <span class="step__number" aria-hidden="true">{{ index + 1 }}</span>
          <h3 class="step__title">{{ step.title }}</h3>
          <p class="step__text">{{ step.text }}</p>
        </li>
      </ol>

      <div class="proof">
        <PhotoMosaic :photos="scolaire.photos" layout="circles" />
        <div class="proof__stats" v-reveal>
          <StatCounter v-for="stat in scolaire.stats" :key="stat.label" :stat="stat" size="xl" />
        </div>
      </div>

      <p class="scolaire__conclusion" v-reveal>{{ scolaire.conclusion }}</p>

      <div class="scolaire__video">
        <YouTubeFacade :video="scolaire.video" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.scolaire {
  background: var(--c-surface);
}

.steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  padding: 0;
  list-style: none;
  text-align: center;
}

.steps::before {
  content: '';
  position: absolute;
  top: 2.1rem;
  left: 16%;
  right: 16%;
  height: 4px;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--mcn-violet), var(--mcn-yellow), var(--mcn-magenta));
}

.step {
  position: relative;
}

.step__number {
  display: grid;
  place-items: center;
  width: 4.2rem;
  height: 4.2rem;
  margin-inline: auto;
  border-radius: 50%;
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 800;
  color: #FFFFFF;
  background: var(--accent);
  box-shadow: 0 0 0 8px var(--c-surface);
}

.step[data-accent='yellow'] .step__number {
  color: var(--mcn-navy);
}

.step__title {
  margin-top: 1.2rem;
  font-size: 1.3rem;
  font-weight: 800;
  text-transform: uppercase;
}

.step__text {
  max-width: 18rem;
  margin: 0.5rem auto 0;
  color: var(--c-text-soft);
}

.proof {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
  margin-top: clamp(3rem, 6vw, 5rem);
}

.proof__stats {
  display: grid;
  gap: 1.5rem;
}

.scolaire__conclusion {
  margin-top: clamp(3rem, 5vw, 4rem);
  font-family: var(--font-display);
  font-size: var(--fs-lead);
  font-weight: 700;
  text-align: center;
  color: var(--c-brand-text);
}

.scolaire__video {
  max-width: 46rem;
  margin: 2.5rem auto 0;
}

@media (max-width: 760px) {
  .steps {
    grid-template-columns: 1fr;
    gap: 2.2rem;
  }

  .steps::before {
    display: none;
  }

  .proof {
    grid-template-columns: 1fr;
  }

  .proof__stats {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
