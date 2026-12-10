import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

// Compteur animé : la valeur finale est rendue côté serveur (lisible par Google),
// puis l'animation repart de 0 quand le chiffre apparaît à l'écran.
export function useCountUp(target: number, element: Ref<HTMLElement | null>, durationMs = 1600) {
  const display = ref(target)
  let observer: IntersectionObserver | null = null
  let frame = 0

  const animate = () => {
    const start = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      display.value = Math.round(target * eased)
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
  }

  onMounted(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !element.value || !('IntersectionObserver' in window)) return

    const rect = element.value.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) return // déjà visible au chargement : pas d'animation

    display.value = 0
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          animate()
          observer?.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(element.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    cancelAnimationFrame(frame)
  })

  return display
}

export const formatNumber = (value: number) => value.toLocaleString('fr-FR')
