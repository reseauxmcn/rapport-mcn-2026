<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useTheme } from '../composables/useTheme'
import { logos, nav } from '../data/report'

const { theme, ready, toggle: toggleTheme } = useTheme()
const open = ref(false)
const scrolled = ref(false)
const active = ref('')

let observer: IntersectionObserver | null = null
const onScroll = () => (scrolled.value = window.scrollY > 24)
const onKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)

  // Surligne le lien de la section en cours de lecture
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) active.value = entry.target.id
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  for (const item of nav) {
    const section = document.getElementById(item.id)
    if (section) observer.observe(section)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  observer?.disconnect()
})
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': scrolled, 'header--open': open }">
    <div class="header__inner container">
      <div class="header__brand">
        <a href="#top" class="header__home" @click="open = false">
          <img class="logo-plate" :src="logos.mcn.src" :alt="logos.mcn.name" :width="logos.mcn.width" :height="logos.mcn.height" />
        </a>
        <div class="header__partners">
          <img
            class="header__city logo-plate"
            :src="logos.forbach.src"
            :alt="logos.forbach.name"
            :title="logos.forbach.name"
            :width="logos.forbach.width"
            :height="logos.forbach.height"
          />
          <img
            class="header__label"
            :src="logos.labelTiersLieu.src"
            :alt="logos.labelTiersLieu.name"
            :title="logos.labelTiersLieu.name"
            :width="logos.labelTiersLieu.width"
            :height="logos.labelTiersLieu.height"
          />
        </div>
      </div>

      <nav id="main-nav" class="header__nav" aria-label="Sections du rapport">
        <ul>
          <li v-for="item in nav" :key="item.id">
            <a
              :href="`#${item.id}`"
              :class="{ 'is-active': active === item.id }"
              :aria-current="active === item.id ? 'true' : undefined"
              @click="open = false"
              >{{ item.label }}</a
            >
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <button
          type="button"
          class="theme-toggle"
          :aria-pressed="ready ? theme === 'dark' : undefined"
          :title="theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'"
          @click="toggleTheme"
        >
          <span class="visually-hidden">Thème sombre</span>
          <svg class="theme-toggle__sun" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" fill="currentColor" />
            <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4M18.7 18.7l-1.4-1.4M6.7 6.7 5.3 5.3" />
            </g>
          </svg>
          <svg class="theme-toggle__moon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" fill="currentColor" />
          </svg>
        </button>

        <button
          type="button"
          class="header__toggle"
          :aria-expanded="open"
          aria-controls="main-nav"
          @click="open = !open"
        >
          <span class="visually-hidden">{{ open ? 'Fermer le menu' : 'Ouvrir le menu' }}</span>
          <span class="header__burger" aria-hidden="true" />
        </button>
      </div>
    </div>
    <span class="header__line" aria-hidden="true" />
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  transition:
    background 0.3s,
    box-shadow 0.3s;
}

.header--scrolled,
.header--open {
  background: var(--c-header);
  backdrop-filter: saturate(1.6) blur(14px);
  box-shadow: 0 6px 24px -16px rgb(20 28 54 / 0.4);
}

.header__line {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: var(--mcn-gradient-logo);
  opacity: 0;
  transition: opacity 0.3s;
}

.header--scrolled .header__line {
  opacity: 1;
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 4.6rem;
}

/* Logo MCN, puis un filet, puis les soutiens institutionnels (Ville de Forbach, label Région Grand Est) */
.header__brand {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  flex-shrink: 0;
}

.header__home {
  display: block;
  line-height: 0;
}

.header__home img {
  width: auto;
  height: 3.2rem;
}

.header__partners {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding-left: 0.9rem;
  border-left: 1px solid rgb(104 76 190 / 0.25);
}

.header__city {
  width: auto;
  height: 3.2rem;
}

.header__label {
  width: auto;
  height: 3.6rem; /* reste dans la hauteur du bandeau (min-height 4.6rem) */
}

:global(html[data-theme='dark']) .header__partners {
  border-left-color: rgb(255 255 255 / 0.22);
}

/* Écrans intermédiaires : la navigation complète a besoin de place */
@media (max-width: 1440px) and (min-width: 1081px) {
  .header__brand {
    gap: 0.6rem;
  }

  .header__partners {
    gap: 0.5rem;
    padding-left: 0.6rem;
  }

  .header__home img,
  .header__city {
    height: 2.7rem;
  }

  .header__label {
    height: 3.1rem;
  }
}

@media (max-width: 600px) {
  .header__brand {
    gap: 0.6rem;
  }

  .header__partners {
    gap: 0.45rem;
    padding-left: 0.6rem;
  }

  .header__home img,
  .header__city {
    height: 2.3rem;
  }

  .header__label {
    height: 2.7rem;
  }
}

@media (max-width: 380px) {
  .header__city {
    display: none;
  }
}

.header__nav ul {
  display: flex;
  gap: 0.25rem;
  list-style: none;
}

.header__nav a {
  display: block;
  padding: 0.5rem 0.8rem;
  border-radius: 999px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--c-heading);
  text-decoration: none;
  transition:
    background 0.2s,
    color 0.2s;
}

.header__nav a:hover {
  background: rgb(104 76 190 / 0.1);
  color: var(--c-brand-text);
}

.header__nav a.is-active {
  background: var(--mcn-violet);
  color: #FFFFFF;
}

.header__toggle {
  display: none;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.header__nav {
  margin-left: auto;
}

.theme-toggle {
  position: relative;
  display: grid;
  place-items: center;
  width: 2.9rem;
  height: 2.9rem;
  border: 0;
  border-radius: 50%;
  color: var(--c-heading);
  background: rgb(104 76 190 / 0.1);
  cursor: pointer;
  overflow: hidden;
  transition: background 0.2s;
}

.theme-toggle:hover {
  background: rgb(104 76 190 / 0.2);
}

.theme-toggle svg {
  position: absolute;
  transition:
    transform 0.45s var(--ease-out),
    opacity 0.3s;
}

/* Soleil affiché en thème sombre (pour revenir au clair), lune en thème clair.
   Les règles du thème sombre sont dans base.css (elles dépendent de <html data-theme>). */
.theme-toggle__sun {
  opacity: 0;
  transform: rotate(-90deg) scale(0.5);
}

@media (max-width: 1080px) {
  .header__toggle {
    display: grid;
    place-items: center;
    width: 2.9rem;
    height: 2.9rem;
    border: 0;
    border-radius: 50%;
    background: var(--c-strong);
    cursor: pointer;
  }

  .header__burger,
  .header__burger::before,
  .header__burger::after {
    display: block;
    width: 1.15rem;
    height: 2px;
    border-radius: 2px;
    background: var(--c-on-strong);
    transition:
      transform 0.3s var(--ease-out),
      background 0.2s;
  }

  .header__burger {
    position: relative;
  }

  .header__burger::before,
  .header__burger::after {
    content: '';
    position: absolute;
    left: 0;
  }

  .header__burger::before {
    transform: translateY(-6px);
  }

  .header__burger::after {
    transform: translateY(6px);
  }

  .header--open .header__burger {
    background: transparent;
  }

  .header--open .header__burger::before {
    transform: rotate(45deg);
  }

  .header--open .header__burger::after {
    transform: rotate(-45deg);
  }

  .header__nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    padding: 0.75rem var(--gutter) 1.5rem;
    background: var(--c-header-solid);
    box-shadow: 0 20px 30px -20px rgb(20 28 54 / 0.4);
    visibility: hidden;
    opacity: 0;
    translate: 0 -8px;
    transition:
      opacity 0.25s,
      translate 0.25s var(--ease-out),
      visibility 0.25s;
  }

  .header--open .header__nav {
    visibility: visible;
    opacity: 1;
    translate: 0 0;
  }

  .header__nav ul {
    flex-direction: column;
  }

  .header__nav a {
    padding: 0.8rem 1rem;
    font-size: 1.1rem;
  }
}
</style>
