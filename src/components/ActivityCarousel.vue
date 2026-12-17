<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Accent, Activity } from '../data/report'

// Carrousel de vidéos : une diapositive par activité, la vidéo se lit sur place.
// Navigation (au-dessus des vidéos) : flèches, liste des activités (cliquable), glisser au doigt/trackpad, flèches du clavier.
const props = defineProps<{ id: string; label: string; activities: Activity[]; accent: Accent; active: boolean }>()

const track = ref<HTMLElement | null>(null)
const current = ref(0)
const playing = ref<number | null>(null)
const count = computed(() => props.activities.length)

const posterOf = (activity: Activity) => activity.poster ?? `https://i.ytimg.com/vi/${activity.video.id}/hqdefault.jpg`
const embedOf = (activity: Activity) => `https://www.youtube-nocookie.com/embed/${activity.video.id}?autoplay=1&rel=0`

function goTo(index: number, behavior: ScrollBehavior = 'smooth') {
  const list = track.value
  const slide = list?.children[index] as HTMLElement | undefined
  if (!list || !slide) return
  const offset = slide.offsetLeft - (list.clientWidth - slide.clientWidth) / 2
  list.scrollTo({ left: offset, behavior })
  current.value = index
}

function play(index: number) {
  if (index !== current.value) goTo(index)
  playing.value = index
}

// La diapositive la plus centrée devient la diapositive courante
let frame = 0
function onScroll() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const list = track.value
    if (!list) return
    const center = list.scrollLeft + list.clientWidth / 2
    let best = 0
    let bestDistance = Infinity
    Array.from(list.children).forEach((child, index) => {
      const el = child as HTMLElement
      const distance = Math.abs(el.offsetLeft + el.clientWidth / 2 - center)
      if (distance < bestDistance) {
        bestDistance = distance
        best = index
      }
    })
    current.value = best
  })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight' && current.value < count.value - 1) {
    event.preventDefault()
    goTo(current.value + 1)
  } else if (event.key === 'ArrowLeft' && current.value > 0) {
    event.preventDefault()
    goTo(current.value - 1)
  }
}

// Changer de diapositive ou d'onglet arrête la vidéo en cours
watch(current, (index) => {
  if (playing.value !== null && playing.value !== index) playing.value = null
})
watch(
  () => props.active,
  (active) => {
    if (!active) playing.value = null
    else requestAnimationFrame(() => goTo(current.value, 'auto'))
  },
)

onMounted(() => goTo(0, 'auto'))
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <div
    class="carousel"
    :data-accent="accent"
    role="region"
    aria-roledescription="carrousel"
    :aria-label="label"
    @keydown="onKeydown"
  >
    <div v-if="count > 1" class="carousel__controls">
      <button
        type="button"
        class="carousel__arrow"
        :disabled="current === 0"
        :aria-controls="`${id}-slide-${current}`"
        @click="goTo(current - 1)"
      >
        <span class="visually-hidden">Vidéo précédente</span>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
        </svg>
      </button>

      <ol class="carousel__chapters" aria-label="Choisir une activité">
        <li v-for="(activity, index) in activities" :key="activity.label">
          <button
            type="button"
            class="chapter"
            :class="{ 'is-current': index === current }"
            :aria-current="index === current ? 'true' : undefined"
            @click="goTo(index)"
          >
            {{ activity.label }}
          </button>
        </li>
      </ol>
      <span class="carousel__counter" aria-hidden="true">{{ current + 1 }} / {{ count }}</span>

      <button
        type="button"
        class="carousel__arrow"
        :disabled="current === count - 1"
        :aria-controls="`${id}-slide-${current}`"
        @click="goTo(current + 1)"
      >
        <span class="visually-hidden">Vidéo suivante</span>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
        </svg>
      </button>
    </div>

    <ul ref="track" class="carousel__track" :class="{ 'is-single': count === 1 }" @scroll.passive="onScroll">
      <li
        v-for="(activity, index) in activities"
        :id="`${id}-slide-${index}`"
        :key="activity.label"
        class="slide"
        :class="{ 'is-current': index === current }"
        role="group"
        aria-roledescription="diapositive"
        :aria-label="`${index + 1} sur ${count} : ${activity.label}`"
      >
        <div class="slide__media">
          <!-- Short vertical : fond flouté derrière le lecteur 9:16 centré -->
          <img
            v-if="playing === index && activity.video.vertical"
            class="slide__backdrop"
            :src="posterOf(activity)"
            alt=""
            aria-hidden="true"
          />
          <iframe
            v-if="playing === index"
            :class="{ 'is-vertical': activity.video.vertical }"
            :src="embedOf(activity)"
            :title="activity.video.title"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          />
          <button
            v-else
            type="button"
            class="slide__poster"
            :aria-label="`Regarder la vidéo : ${activity.label}`"
            :tabindex="index === current ? 0 : -1"
            @click="play(index)"
          >
            <img
              :src="posterOf(activity)"
              :alt="`Aperçu de la vidéo : ${activity.label}`"
              width="480"
              height="360"
              loading="lazy"
              decoding="async"
            />
            <span class="slide__shade" aria-hidden="true" />
            <span class="slide__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            </span>
            <span class="slide__info" aria-hidden="true">
              <span class="slide__title">{{ activity.label }}</span>
              <span v-if="activity.video.duration" class="slide__duration">{{ activity.video.duration }}</span>
            </span>
          </button>
        </div>
      </li>
    </ul>

    <p class="visually-hidden" aria-live="polite">Vidéo {{ current + 1 }} sur {{ count }} : {{ activities[current]?.label }}</p>
  </div>
</template>

<style scoped>
.carousel {
  position: relative;
}

/* Défilement natif avec aimantation : fluide au doigt, au trackpad et à la molette */
.carousel__track {
  display: flex;
  gap: clamp(0.75rem, 2vw, 1.25rem);
  padding: 0.5rem 0 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 11%;
  scrollbar-width: none;
  list-style: none;
  overscroll-behavior-x: contain;
  /* Fondu sur les bords : on devine les vidéos voisines sans coupure nette */
  mask-image: linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%);
}

.carousel__track::-webkit-scrollbar {
  display: none;
}

/* Marges pour pouvoir centrer la première et la dernière diapositive */
.carousel__track::before,
.carousel__track::after {
  content: '';
  flex: 0 0 calc((100% - min(78%, 46rem)) / 2 - clamp(0.75rem, 2vw, 1.25rem));
}

.carousel__track.is-single::before,
.carousel__track.is-single::after {
  flex-basis: calc((100% - min(78%, 46rem)) / 2);
}

.slide {
  flex: 0 0 min(78%, 46rem);
  scroll-snap-align: center;
  opacity: 0.5;
  transform: scale(0.94);
  transition:
    opacity 0.4s var(--ease-out),
    transform 0.4s var(--ease-out);
}

.slide.is-current {
  opacity: 1;
  transform: none;
}

.slide__media {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--mcn-navy);
  box-shadow: var(--shadow-lift);
}

.slide.is-current .slide__media::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 3px var(--accent);
  pointer-events: none;
}

.slide iframe,
.slide__poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.slide iframe.is-vertical {
  left: 50%;
  right: auto;
  width: auto;
  aspect-ratio: 9 / 16;
  transform: translateX(-50%);
}

.slide__backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(24px) brightness(0.6);
  transform: scale(1.1);
}

.slide__poster {
  padding: 0;
  background: none;
  cursor: pointer;
}

.slide__poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease-out);
}

.slide__poster:hover img {
  transform: scale(1.04);
}

.slide__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgb(20 28 54 / 0.85) 0%, rgb(20 28 54 / 0.1) 45%, transparent 70%);
}

.slide__play {
  position: absolute;
  left: 50%;
  top: 50%;
  display: grid;
  place-items: center;
  width: clamp(3.5rem, 7vw, 5rem);
  height: clamp(3.5rem, 7vw, 5rem);
  border-radius: 50%;
  color: #FFFFFF;
  background: var(--mcn-gradient-orb);
  box-shadow: 0 12px 30px rgb(129 20 176 / 0.5);
  transform: translate(-50%, -50%);
  transition: transform 0.35s var(--ease-out);
}

.slide__poster:hover .slide__play,
.slide__poster:focus-visible .slide__play {
  transform: translate(-50%, -50%) scale(1.1);
}

.slide__info {
  position: absolute;
  left: clamp(1rem, 3vw, 1.6rem);
  right: clamp(1rem, 3vw, 1.6rem);
  bottom: clamp(0.9rem, 2.5vw, 1.4rem);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  text-align: left;
}

.slide__title {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 2vw + 0.6rem, 2rem);
  font-weight: 800;
  line-height: 1.1;
  text-transform: uppercase;
  color: #FFFFFF;
}

.slide__duration {
  flex: none;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #FFFFFF;
  background: rgb(20 28 54 / 0.7);
}

.carousel__controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.carousel__arrow {
  flex: none;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 50%;
  color: var(--c-on-strong);
  background: var(--c-strong);
  cursor: pointer;
  transition:
    opacity 0.2s,
    transform 0.2s var(--ease-out);
}

.carousel__arrow:hover:not(:disabled) {
  transform: scale(1.08);
}

.carousel__arrow:disabled {
  opacity: 0.25;
  cursor: default;
}

/* Liste des activités : sert de repère (où suis-je ?) et de raccourci */
.carousel__chapters {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.4rem;
  padding: 0;
  list-style: none;
}

.chapter {
  padding: 0.4rem 0.85rem;
  border: 0;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--c-text-soft);
  background: transparent;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
}

.chapter:hover {
  color: var(--c-heading);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}

.chapter.is-current {
  color: #FFFFFF;
  background: var(--accent);
}

[data-accent='yellow'] .chapter.is-current {
  color: var(--mcn-navy);
}

.carousel__counter {
  display: none;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--c-text-soft);
}

@media (max-width: 640px) {
  .carousel__counter {
    display: block;
  }

  .slide {
    flex-basis: 86%;
  }

  .carousel__track::before,
  .carousel__track::after {
    flex-basis: calc(7% - clamp(0.75rem, 2vw, 1.25rem));
  }

  .carousel__chapters {
    display: none;
  }

  .carousel__controls {
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .slide {
    transform: none;
  }
}
</style>
