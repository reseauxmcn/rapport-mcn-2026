import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Site statique pré-rendu (vite-ssg) : HTML complet au build, idéal pour le SEO et Vercel.
export default defineConfig({
  plugins: [vue()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    beastiesOptions: false,
  },
})
