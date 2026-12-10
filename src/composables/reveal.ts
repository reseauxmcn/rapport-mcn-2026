import type { Directive } from 'vue'

// v-reveal : ajoute .is-visible quand l'élément entre à l'écran. Valeur optionnelle = délai en ms.
// Un seul IntersectionObserver partagé par toute la page.

let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return null
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
  }
  return observer
}

export const vReveal: Directive<HTMLElement, number | undefined> = {
  getSSRProps(binding) {
    return {
      class: 'reveal',
      style: binding.value ? `--reveal-delay:${binding.value}ms` : undefined,
    }
  },
  mounted(element, binding) {
    element.classList.add('reveal')
    if (binding.value) element.style.setProperty('--reveal-delay', `${binding.value}ms`)
    const io = getObserver()
    if (io) io.observe(element)
    else element.classList.add('is-visible')
  },
  unmounted(element) {
    observer?.unobserve(element)
  },
}
