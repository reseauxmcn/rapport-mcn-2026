# Rapport d’activité 2026 – Maison des Cultures Numériques

Page web du rapport d’activité 2026 de la MCN de Forbach.

**Stack** : Vue 3 + TypeScript + Vite, pré-rendu statique avec `vite-ssg` (HTML complet pour le SEO), `@unhead/vue` pour les balises `<head>`, polices auto-hébergées (`@fontsource`).

## Lancer en local

```bash
npm install
npm run dev       # http://localhost:5173
```

Pour vérifier la version finale (pré-rendue, comme sur Vercel) :

```bash
npm run build
npm run preview   # http://localhost:4173
```

## Modifier le contenu

- **Textes, chiffres, vidéos** : `src/data/report.ts`. Les vidéos YouTube sont des placeholders : remplacer l’`id` (11 caractères après `watch?v=`).
- **Couleurs et typographies de la charte** : `src/styles/tokens.css`.
- **Images** : `public/images/photos` et `public/images/logos` (WebP).

## Mise en ligne sur Vercel

1. Importer le dépôt dans Vercel : le preset **Vite** est détecté (build `npm run build`, sortie `dist`, réglés aussi dans `vercel.json`).
2. Une fois le domaine définitif connu, le mettre à jour dans :
   - `src/data/report.ts` → `site.url`
   - `public/robots.txt` et `public/sitemap.xml`

## Structure

```
src/
  data/report.ts        contenu du rapport
  styles/               charte (tokens.css) et base
  components/           briques réutilisables (cartes, compteurs, vidéo, en-tête…)
  sections/             une section de page par thème du rapport
  composables/          animations au scroll et compteurs
public/                 images, favicon, image de partage, robots.txt, sitemap.xml
```
