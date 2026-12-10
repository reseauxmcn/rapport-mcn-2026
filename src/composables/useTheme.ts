import { onMounted, ref } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'mcn-theme'

// Le thème initial est posé avant l'affichage par le script de index.html (pas de flash).
// Ce composable lit ce thème et permet de le basculer ; le choix est mémorisé dans le navigateur.
export function useTheme() {
  const theme = ref<Theme>('light')
  const ready = ref(false)

  onMounted(() => {
    theme.value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
    ready.value = true

    // Sans choix enregistré, on suit le réglage du système s'il change.
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', (event) => {
      if (readStored()) return
      apply(event.matches ? 'dark' : 'light', false)
    })
  })

  function apply(next: Theme, remember = true) {
    const root = document.documentElement
    root.classList.add('theme-transition')
    root.dataset.theme = next
    theme.value = next
    window.setTimeout(() => root.classList.remove('theme-transition'), 400)
    if (remember) {
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* stockage indisponible (navigation privée…) : le thème reste valable pour la visite */
      }
    }
  }

  const toggle = () => apply(theme.value === 'dark' ? 'light' : 'dark')

  return { theme, ready, toggle }
}

function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}
