<script setup lang="ts">
import type { Picture } from '../data/report'

withDefaults(defineProps<{ photos: Picture[]; layout?: 'row' | 'circles' }>(), { layout: 'row' })
</script>

<template>
  <div class="mosaic" :class="`mosaic--${layout}`" :style="{ '--count': photos.length }">
    <figure v-for="(photo, index) in photos" :key="photo.src" class="mosaic__item" v-reveal="index * 90">
      <img
        :src="photo.src"
        :alt="photo.alt"
        :width="photo.width"
        :height="photo.height"
        loading="lazy"
        decoding="async"
      />
    </figure>
  </div>
</template>

<style scoped>
.mosaic {
  display: grid;
  gap: clamp(0.75rem, 2vw, 1.25rem);
}

.mosaic--row {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
}

.mosaic__item {
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--c-line);
  box-shadow: var(--shadow-card);
}

.mosaic--row .mosaic__item {
  aspect-ratio: 4 / 3;
}

.mosaic img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s var(--ease-out);
}

.mosaic__item:hover img {
  transform: scale(1.05);
}

/* Cercles qui se chevauchent, comme dans le rapport */
.mosaic--circles {
  grid-template-columns: repeat(var(--count), 1fr);
  gap: 0;
  padding-inline: 4%;
}

.mosaic--circles .mosaic__item {
  aspect-ratio: 1;
  border-radius: 50%;
  margin-inline: -7%;
  border: 5px solid var(--c-surface);
  outline: 3px solid var(--mcn-pink);
  outline-offset: -2px;
}

.mosaic--circles .mosaic__item:nth-child(2) {
  outline-color: var(--mcn-violet);
  translate: 0 14%;
  z-index: 1;
}

.mosaic--circles .mosaic__item:nth-child(3) {
  outline-color: var(--mcn-yellow);
}
</style>
