<script setup lang="ts">
import { ref } from 'vue'
import ActivityCarousel from '../components/ActivityCarousel.vue'
import SectionHeading from '../components/SectionHeading.vue'
import StatCounter from '../components/StatCounter.vue'
import { extrascolaire } from '../data/report'

// Onglets (un par catégorie) + un carrousel de vidéos par onglet.
// Tous les panneaux sont rendus dans le HTML (SEO) ; seuls les inactifs sont masqués.
const tabs = extrascolaire.cards.map((card, index) => ({ ...card, id: `extrascolaire-tab-${index}` }))
const selected = ref(0)
const tabButtons = ref<HTMLButtonElement[]>([])

function select(index: number, focus = false) {
  selected.value = (index + tabs.length) % tabs.length
  if (focus) tabButtons.value[selected.value]?.focus()
}

// Navigation clavier standard des onglets (flèches, Début, Fin)
function onTabKeydown(event: KeyboardEvent) {
  const keys: Record<string, number> = {
    ArrowRight: selected.value + 1,
    ArrowLeft: selected.value - 1,
    Home: 0,
    End: tabs.length - 1,
  }
  const target = keys[event.key]
  if (target === undefined) return
  event.preventDefault()
  select(target, true)
}

const videoCount = (count: number) => (count > 1 ? `${count} vidéos` : '1 vidéo')
</script>

<template>
  <section id="extrascolaire" class="section" aria-labelledby="extrascolaire-title">
    <div class="container">
      <SectionHeading
        id="extrascolaire-title"
        number="02"
        eyebrow="Extrascolaire"
        :title="extrascolaire.title"
        :lead="extrascolaire.lead"
      />

      <div class="tabs" role="tablist" aria-label="Catégories d’activités" v-reveal @keydown="onTabKeydown">
        <button
          v-for="(tab, index) in tabs"
          :id="tab.id"
          :key="tab.id"
          ref="tabButtons"
          type="button"
          role="tab"
          class="tab"
          :class="{ 'is-selected': selected === index }"
          :data-accent="tab.accent"
          :aria-selected="selected === index"
          :aria-controls="`${tab.id}-panel`"
          :tabindex="selected === index ? 0 : -1"
          @click="select(index)"
        >
          <span class="tab__title">{{ tab.title }}</span>
          <span class="tab__count">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
            {{ videoCount(tab.activities.length) }}
          </span>
        </button>
      </div>

      <div
        v-for="(tab, index) in tabs"
        :id="`${tab.id}-panel`"
        :key="`${tab.id}-panel`"
        class="panel"
        role="tabpanel"
        :aria-labelledby="tab.id"
        :hidden="selected !== index"
        :data-accent="tab.accent"
      >
        <p v-if="tab.text" class="panel__text">{{ tab.text }}</p>
        <ActivityCarousel
          :id="tab.id"
          :label="`Vidéos : ${tab.title}`"
          :activities="tab.activities"
          :accent="tab.accent"
          :active="selected === index"
        />
      </div>

      <div class="highlight" v-reveal>
        <span class="highlight__orb" aria-hidden="true" />
        <StatCounter v-for="stat in extrascolaire.stats" :key="stat.label" :stat="stat" />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Onglets : un par catégorie, l'onglet actif prend la couleur de sa catégorie */
.tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  padding: 0.4rem;
  border-radius: calc(var(--radius) + 0.4rem);
  background: color-mix(in srgb, var(--c-text) 6%, transparent);
}

.tab {
  position: relative;
  display: grid;
  gap: 0.35rem;
  padding: 1rem 1.2rem;
  border: 0;
  border-radius: var(--radius);
  text-align: left;
  background: transparent;
  cursor: pointer;
  transition:
    background 0.25s,
    box-shadow 0.25s;
}

.tab:hover {
  background: color-mix(in srgb, var(--c-surface) 60%, transparent);
}

.tab.is-selected {
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
}

.tab::before {
  content: '';
  position: absolute;
  left: 1.2rem;
  right: 1.2rem;
  bottom: 0.45rem;
  height: 4px;
  border-radius: 4px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s var(--ease-out);
}

.tab.is-selected::before {
  transform: scaleX(1);
}

.tab__title {
  font-family: var(--font-display);
  font-size: var(--fs-h3);
  font-weight: 800;
  text-transform: uppercase;
  color: var(--c-heading);
}

.tab__count {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding-bottom: 0.5rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--c-text-soft);
}

.tab.is-selected .tab__count {
  color: var(--accent-text);
}

.panel {
  margin-top: 1.5rem;
}

.panel__text {
  max-width: 44rem;
  margin: 0 auto 0.5rem;
  font-size: 1.05rem;
  text-align: center;
  color: var(--c-text-soft);
}

.highlight {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: clamp(3rem, 6vw, 4.5rem);
  padding-left: clamp(1.5rem, 3vw, 2.5rem);
}

.highlight__orb {
  position: absolute;
  left: -2rem;
  top: -2.2rem;
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: var(--mcn-gradient-orb);
  opacity: 0.85;
  z-index: -1;
}

@media (max-width: 760px) {
  .tabs {
    grid-template-columns: 1fr;
  }

  .tab {
    grid-template-columns: 1fr auto;
    align-items: center;
    padding: 0.85rem 1rem 1.1rem;
  }

  .tab__count {
    padding-bottom: 0;
  }

  .highlight {
    grid-template-columns: 1fr;
  }
}
</style>
