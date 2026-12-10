import { ViteSSG } from 'vite-ssg/single-page'
import '@fontsource-variable/urbanist'
import '@fontsource-variable/inter'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.vue'
import { vReveal } from './composables/reveal'

// Pré-rendu statique : `npm run build` génère un index.html complet (contenu + balises SEO).
export const createApp = ViteSSG(App, ({ app }) => {
  app.directive('reveal', vReveal)
})
