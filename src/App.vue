<script setup lang="ts">
import { useHead } from '@unhead/vue'
import HeroSection from './components/HeroSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import { allVideos, site } from './data/report'
import ChiffresSection from './sections/ChiffresSection.vue'
import EntreprisesSection from './sections/EntreprisesSection.vue'
import EvenementsSection from './sections/EvenementsSection.vue'
import ExtrascolaireSection from './sections/ExtrascolaireSection.vue'
import InclusionSection from './sections/InclusionSection.vue'
import MissionsSection from './sections/MissionsSection.vue'
import PartenairesSection from './sections/PartenairesSection.vue'
import ProgrammesSection from './sections/ProgrammesSection.vue'
import ScolaireSection from './sections/ScolaireSection.vue'

const pageTitle = `${site.title} – ${site.name} de ${site.city}`
const ogImage = `${site.url}/og-image.jpg`

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['EducationalOrganization', 'CivicStructure'],
      '@id': `${site.url}/#organisation`,
      name: site.name,
      alternateName: site.shortName,
      url: site.url,
      logo: `${site.url}/images/logos/mcn.webp`,
      image: `${site.url}/images/photos/batiment-mcn.webp`,
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: 'Grand Est', addressCountry: 'FR' },
      parentOrganization: { '@type': 'GovernmentOrganization', name: `Ville de ${site.city}` },
      sameAs: [site.youtube],
    },
    {
      '@type': 'WebPage',
      '@id': `${site.url}/#page`,
      url: site.url,
      name: pageTitle,
      description: site.description,
      inLanguage: 'fr-FR',
      about: { '@id': `${site.url}/#organisation` },
      primaryImageOfPage: ogImage,
    },
    ...allVideos.map((video) => ({
      '@type': 'VideoObject',
      name: video.title,
      description: `${video.title} – ${site.name}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
      uploadDate: '2026-08-01',
    })),
  ],
}

useHead({
  htmlAttrs: { lang: 'fr' },
  title: pageTitle,
  link: [{ rel: 'canonical', href: `${site.url}/` }],
  meta: [
    { name: 'description', content: site.description },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:site_name', content: site.name },
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: site.description },
    { property: 'og:url', content: `${site.url}/` },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: `${site.name} – ${site.title}` },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle },
    { name: 'twitter:description', content: site.description },
    { name: 'twitter:image', content: ogImage },
  ],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(structuredData) }],
})
</script>

<template>
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <SiteHeader />
  <main id="contenu">
    <HeroSection />
    <MissionsSection />
    <ExtrascolaireSection />
    <ScolaireSection />
    <EvenementsSection />
    <InclusionSection />
    <EntreprisesSection />
    <ProgrammesSection />
    <ChiffresSection />
    <PartenairesSection />
  </main>
  <SiteFooter />
</template>
