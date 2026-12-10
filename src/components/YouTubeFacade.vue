<script setup lang="ts">
import { ref } from 'vue'
import type { Video } from '../data/report'

// Façade YouTube : seule la miniature est chargée. Le lecteur (youtube-nocookie) n'arrive qu'au clic,
// ce qui garde la page rapide et évite tout cookie tant que la vidéo n'est pas lancée.
const props = defineProps<{ video: Video; caption?: string; autoplay?: boolean; hideCaption?: boolean }>()
const playing = ref(props.autoplay)
const thumbnail = `https://i.ytimg.com/vi/${props.video.id}/hqdefault.jpg`
const embed = `https://www.youtube-nocookie.com/embed/${props.video.id}?autoplay=1&rel=0`
</script>

<template>
  <figure class="video" v-reveal>
    <div class="video__frame">
      <iframe
        v-if="playing"
        :src="embed"
        :title="video.title"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
      <button v-else type="button" class="video__poster" :aria-label="`Lire la vidéo : ${video.title}`" @click="playing = true">
        <img :src="thumbnail" :alt="`Miniature de la vidéo : ${video.title}`" width="480" height="360" loading="lazy" decoding="async" />
        <span class="video__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        </span>
      </button>
    </div>
    <figcaption v-if="!hideCaption" class="video__caption">
      <span class="video__badge">Vidéo</span>
      {{ caption ?? video.title }}
    </figcaption>
  </figure>
</template>

<style scoped>
.video {
  margin: 0;
}

.video__frame {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--mcn-navy);
  box-shadow: var(--shadow-lift);
}

.video__frame::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 3px;
  background: var(--mcn-gradient-logo);
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

.video iframe,
.video__poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.video__poster {
  padding: 0;
  cursor: pointer;
  background: none;
}

.video__poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease-out), filter 0.6s;
  filter: saturate(0.95);
}

.video__poster:hover img {
  transform: scale(1.04);
  filter: saturate(1.1);
}

.video__play {
  position: absolute;
  left: 50%;
  top: 50%;
  display: grid;
  place-items: center;
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 50%;
  color: #FFFFFF;
  background: var(--mcn-gradient-orb);
  box-shadow: 0 10px 30px rgb(129 20 176 / 0.45);
  transform: translate(-50%, -50%);
  transition: transform 0.35s var(--ease-out);
}

.video__poster:hover .video__play,
.video__poster:focus-visible .video__play {
  transform: translate(-50%, -50%) scale(1.1);
}

.video__caption {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.85rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--c-text-soft);
}

.video__badge {
  flex: none;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #FFFFFF;
  background: var(--mcn-violet);
}
</style>
