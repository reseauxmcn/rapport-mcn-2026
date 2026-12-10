<script setup lang="ts">
import { heroPhoto, logos, site } from '../data/report'
</script>

<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="hero__inner container">
      <div class="hero__text">
        <p class="hero__eyebrow">{{ site.name }} · {{ site.city }}</p>
        <h1 id="hero-title" class="hero__title">
          Rapport d’activité <span class="hero__year">2026</span>
        </h1>
        <p class="hero__tagline">{{ site.tagline }}</p>

        <div class="hero__actions">
          <a href="#missions" class="button button--primary">Découvrir le rapport</a>
          <a href="#chiffres" class="button button--ghost">L’année en chiffres</a>
        </div>

        <div class="hero__logos">
          <img
            :src="logos.mcn.src"
            :alt="logos.mcn.name"
            :width="logos.mcn.width"
            :height="logos.mcn.height"
            class="hero__logo hero__logo--mcn logo-plate"
          />
          <img
            :src="logos.forbach.src"
            :alt="logos.forbach.name"
            :width="logos.forbach.width"
            :height="logos.forbach.height"
            class="hero__logo logo-plate"
          />
        </div>
      </div>

      <div class="hero__visual">
        <span class="orb orb--violet" aria-hidden="true" />
        <span class="orb orb--yellow" aria-hidden="true" />
        <span class="orb orb--gradient" aria-hidden="true" />
        <figure class="hero__photo">
          <img
            :src="heroPhoto.src"
            :alt="heroPhoto.alt"
            :width="heroPhoto.width"
            :height="heroPhoto.height"
            fetchpriority="high"
            decoding="async"
          />
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-block: clamp(2.5rem, 6vw, 5rem) clamp(4rem, 8vw, 7rem);
  background:
    radial-gradient(60rem 30rem at 110% -10%, rgb(129 20 176 / 0.12), transparent 60%),
    radial-gradient(40rem 26rem at -10% 110%, rgb(255 66 145 / 0.1), transparent 60%),
    var(--c-surface);
}

.hero__inner {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  align-items: center;
  gap: clamp(2rem, 5vw, 4.5rem);
}

.hero__eyebrow {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(0.95rem, 0.6vw + 0.8rem, 1.25rem);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--c-pink-text);
}

.hero__title {
  margin-top: 1.1rem;
  font-size: var(--fs-hero);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 0.98;
  color: var(--c-magenta-text);
}

.hero__year {
  display: inline-block;
  background: var(--mcn-gradient-logo);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero__tagline {
  margin-top: 1.5rem;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1vw + 1rem, 1.6rem);
  font-weight: 700;
  color: var(--c-brand-text);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 2.2rem;
}

.button {
  display: inline-flex;
  align-items: center;
  padding: 0.95rem 1.6rem;
  border-radius: 999px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.02rem;
  text-decoration: none;
  transition:
    transform 0.25s var(--ease-out),
    box-shadow 0.25s,
    background 0.25s;
}

.button:hover {
  transform: translateY(-2px);
}

.button--primary {
  color: #FFFFFF;
  background: var(--mcn-violet);
  box-shadow: 0 12px 28px -12px rgb(104 76 190 / 0.8);
}

.button--primary:hover {
  background: var(--mcn-indigo);
}

.button--ghost {
  color: var(--c-heading);
  box-shadow: inset 0 0 0 2px var(--c-heading);
}

.hero__logos {
  display: flex;
  align-items: center;
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-top: 2.8rem;
}

.hero__logo {
  width: auto;
  height: clamp(3rem, 5vw, 4rem);
}

.hero__visual {
  position: relative;
  aspect-ratio: 1 / 0.92;
}

.hero__photo {
  position: absolute;
  inset: 10% 12% 8% 4%;
  margin: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 30px 60px -28px rgb(20 28 54 / 0.55);
  rotate: -2deg;
}

.hero__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.orb {
  position: absolute;
  border-radius: 50%;
  animation: float 9s ease-in-out infinite;
}

.orb--violet {
  width: 42%;
  aspect-ratio: 1;
  top: -6%;
  right: -4%;
  background: var(--mcn-violet);
}

.orb--yellow {
  width: 17%;
  aspect-ratio: 1;
  top: 44%;
  right: 0;
  z-index: 1;
  background: var(--mcn-yellow);
  animation-delay: -3s;
}

.orb--gradient {
  width: 30%;
  aspect-ratio: 1;
  bottom: -4%;
  right: 6%;
  z-index: 1;
  background: var(--mcn-gradient-orb);
  animation-delay: -6s;
}

@keyframes float {
  50% {
    translate: 0 -14px;
  }
}

@media (max-width: 860px) {
  .hero__inner {
    grid-template-columns: 1fr;
  }

  .hero__visual {
    max-width: 34rem;
    width: 100%;
    margin-inline: auto;
  }
}
</style>
