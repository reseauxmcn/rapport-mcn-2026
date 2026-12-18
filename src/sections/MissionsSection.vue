<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import { missions } from '../data/report'

/* Chaque carte ouvre une fenêtre « photos ». Les galeries seront remplies au fur et à mesure
   (tâches Notion « Visuels – … ») ; en attendant, la fenêtre l'annonce clairement. */

/* Désactivé pour le moment : passer à `true` pour réafficher « Voir les photos » et la fenêtre. */
const photosEnabled = false

const dialog = ref<HTMLDialogElement | null>(null)
const openIndex = ref<number | null>(null)
const current = computed(() => (openIndex.value === null ? null : missions.pillars[openIndex.value]))
let opener: HTMLElement | null = null

function open(index: number, event: Event) {
  opener = event.currentTarget as HTMLElement
  openIndex.value = index
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

function onClosed() {
  openIndex.value = null
  opener?.focus()
}

// Clic sur le fond (hors du panneau) : ferme la fenêtre
function onBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) close()
}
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
          :class="{ 'pillar--clickable': photosEnabled }"
          :data-accent="pillar.accent"
          v-reveal="index * 100"
        >
          <span class="pillar__dot" aria-hidden="true" />
          <h3 class="pillar__title">{{ pillar.title }}</h3>
          <ul class="pillar__list">
            <li v-for="item in pillar.items" :key="item">{{ item }}</li>
          </ul>

          <!-- Le bouton couvre toute la carte (voir .pillar__open::before) -->
          <button
            v-if="photosEnabled"
            type="button"
            class="pillar__open"
            aria-haspopup="dialog"
            @click="open(index, $event)">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2" />
              <circle cx="9" cy="10" r="1.8" fill="currentColor" />
              <path d="m4 17 5-4.5 3.5 3 3-2.5L20 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
            </svg>
            <span>Voir les photos<span class="visually-hidden"> : {{ pillar.title }}</span></span>
          </button>
        </li>
      </ol>

      <p class="missions__conclusion" v-reveal>{{ missions.conclusion }}</p>
    </div>

    <dialog
      v-if="photosEnabled"
      ref="dialog"
      class="gallery"
      :data-accent="current?.accent"
      aria-labelledby="gallery-title"
      @close="onClosed"
      @click="onBackdrop"
    >
      <div v-if="current" class="gallery__panel">
        <header class="gallery__head">
          <span class="pillar__dot gallery__dot" aria-hidden="true" />
          <h3 id="gallery-title" class="gallery__title">{{ current.title }}</h3>
          <button type="button" class="gallery__close" @click="close">
            <span class="visually-hidden">Fermer</span>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
            </svg>
          </button>
        </header>

        <ul class="gallery__grid" aria-label="Photos à venir">
          <li v-for="item in current.items" :key="item" class="gallery__slot">
            <span class="gallery__slot-label">{{ item }}</span>
          </li>
        </ul>

        <p class="gallery__note">Les photos de cette mission seront ajoutées prochainement.</p>
      </div>
    </dialog>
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
  display: flex;
  flex-direction: column;
  padding: 1.8rem 1.6rem 1.5rem;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s,
    outline-color 0.2s;
  outline: 2px solid transparent;
  outline-offset: -2px;
}

.pillar--clickable {
  cursor: pointer;
}

.pillar:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lift);
}

.pillar--clickable:hover {
  outline-color: color-mix(in srgb, var(--accent) 55%, transparent);
}

/* Focus clavier visible sur toute la carte */
.pillar:has(.pillar__open:focus-visible) {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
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
  pointer-events: none;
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
  margin-bottom: 1.4rem;
  display: grid;
  gap: 0.3rem;
  font-weight: 600;
  color: var(--c-text);
}

.pillar__open {
  position: static;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  align-self: flex-start;
  margin-top: auto;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-weight: 700;
  color: var(--accent-text);
  cursor: pointer;
}

/* Zone cliquable étendue à toute la carte */
.pillar__open::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}

.pillar__open:focus-visible {
  outline: none;
}

.pillar__open > span {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.25em;
  text-decoration-color: color-mix(in srgb, currentColor 35%, transparent);
  transition: text-decoration-color 0.2s;
}

.pillar:hover .pillar__open > span {
  text-decoration-color: currentColor;
}

.missions__conclusion {
  margin-top: 2.8rem;
  font-family: var(--font-display);
  font-size: var(--fs-lead);
  font-weight: 700;
  color: var(--c-brand-text);
  text-align: center;
}

/* ---------- Fenêtre photos ---------- */
.gallery {
  width: min(56rem, calc(100% - 2rem));
  max-height: calc(100% - 2rem);
  padding: 0;
  border: 0;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  color: var(--c-text);
  box-shadow: var(--shadow-lift);
}

.gallery::backdrop {
  background: rgb(12 16 34 / 0.72);
  backdrop-filter: blur(4px);
}

.gallery[open] {
  animation: gallery-in 0.3s var(--ease-out);
}

@keyframes gallery-in {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
}

.gallery__panel {
  padding: 1.6rem 1.6rem 1.8rem;
}

.gallery__head {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.gallery__dot {
  width: 1.6rem;
  height: 1.6rem;
}

.gallery__title {
  font-size: 1.4rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.gallery__close {
  display: grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  margin-left: auto;
  border: 0;
  border-radius: 50%;
  background: rgb(104 76 190 / 0.1);
  color: var(--c-heading);
  cursor: pointer;
}

.gallery__close:hover {
  background: rgb(104 76 190 / 0.2);
}

.gallery__close:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

.gallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
  gap: 0.9rem;
  margin-top: 1.4rem;
  padding: 0;
  list-style: none;
}

.gallery__slot {
  display: flex;
  align-items: flex-end;
  aspect-ratio: 4 / 3;
  padding: 0.9rem;
  border-radius: var(--radius-sm);
  border: 2px dashed color-mix(in srgb, var(--accent) 45%, transparent);
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}

.gallery__slot-label {
  font-weight: 700;
  color: var(--c-heading);
}

.gallery__note {
  margin-top: 1.2rem;
  color: var(--c-text-soft);
}

@media (max-width: 600px) {
  .gallery {
    width: 100%;
    max-width: none;
    height: 100%;
    max-height: none;
    margin: 0;
    border-radius: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pillar,
  .pillar::after,
  .gallery[open] {
    transition: none;
    animation: none;
  }

  .pillar:hover {
    transform: none;
  }
}
</style>
