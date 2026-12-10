<script setup lang="ts">
import { logos, site } from '../data/report'
</script>

<template>
  <footer class="footer">
    <span class="footer__line" aria-hidden="true" />
    <div class="footer__inner container">
      <div class="footer__brand">
        <div class="footer__logos">
          <img class="logo-plate" :src="logos.mcn.src" :alt="logos.mcn.name" :width="logos.mcn.width" :height="logos.mcn.height" loading="lazy" />
          <img
            class="logo-plate"
            :src="logos.forbach.src"
            :alt="logos.forbach.name"
            :width="logos.forbach.width"
            :height="logos.forbach.height"
            loading="lazy"
          />
        </div>
        <p class="footer__tagline">{{ site.tagline }}</p>
      </div>

      <div class="footer__links">
        <p class="footer__title">Suivre la MCN</p>
        <a :href="site.youtube" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              fill="currentColor"
              d="M23 12s0-3.6-.46-5.33a2.78 2.78 0 0 0-1.95-1.96C18.88 4.25 12 4.25 12 4.25s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.67C1 8.4 1 12 1 12s0 3.6.46 5.33a2.78 2.78 0 0 0 1.95 1.96c1.71.46 8.59.46 8.59.46s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96C23 15.6 23 12 23 12ZM9.75 15.27V8.73L15.5 12l-5.75 3.27Z"
            />
          </svg>
          Chaîne YouTube
          <span class="visually-hidden">(nouvel onglet)</span>
        </a>
      </div>
    </div>
    <p class="footer__legal container">
      © 2026 {{ site.name }} – Ville de {{ site.city }}. {{ site.title }}.
    </p>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  padding-block: 4rem 2rem;
  background: var(--c-surface);
}

.footer__line {
  position: absolute;
  inset: 0 0 auto;
  height: 6px;
  background: var(--mcn-gradient-logo);
}

.footer__inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 2.5rem;
}

.footer__logos {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.footer__logos img {
  width: auto;
  height: 3.6rem;
}

.footer__tagline {
  margin-top: 1.2rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--c-brand-text);
}

.footer__title {
  font-family: var(--font-display);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.85rem;
  color: var(--c-heading);
}

.footer__links a {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.8rem;
  padding: 0.7rem 1.2rem;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
  color: var(--c-on-strong);
  background: var(--c-strong);
  transition: background 0.25s;
}

.footer__links a:hover {
  background: var(--mcn-violet);
}

.footer__legal {
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--c-line);
  font-size: 0.85rem;
  color: var(--c-text-soft);
}
</style>
