// Contenu du rapport d'activité 2026 de la Maison des Cultures Numériques (Forbach).
// Tout le texte de la page est ici : pour corriger un chiffre ou un intitulé, c'est ce fichier qu'on modifie.

export type Accent = 'violet' | 'red' | 'yellow' | 'magenta' | 'pink' | 'orange'

export interface Picture {
  src: string
  alt: string
  width: number
  height: number
}

export interface Card {
  title: string
  text?: string
  items?: string[]
  accent: Accent
}

export interface Video {
  /** Identifiant YouTube (11 caractères). Placeholder en attendant les vidéos définitives. */
  id: string
  title: string
  /** Durée affichée à côté de l'activité (mm:ss). */
  duration?: string
  /** Vidéo verticale (Short YouTube 9:16) : le lecteur s'affiche au centre du cadre 16:9. */
  vertical?: boolean
}

export interface Activity {
  label: string
  video: Video
  /** Image d'aperçu de la diapositive. Par défaut : la miniature YouTube de la vidéo. */
  poster?: string
}

export interface Stat {
  prefix?: string
  value: number
  suffix?: string
  label: string
  detail?: string
  accent: Accent
}

export interface Logo {
  name: string
  src: string
  width: number
  height: number
}

const photo = (name: string, alt: string, width: number, height: number): Picture => ({
  src: `/images/photos/${name}.webp`,
  alt,
  width,
  height,
})

const logo = (file: string, name: string, width: number, height: number): Logo => ({
  name,
  src: `/images/logos/${file}.webp`,
  width,
  height,
})

/** Vidéos de la chaîne YouTube de la MCN, utilisées comme placeholders en attendant les vidéos de chaque atelier. */
const placeholder = {
  tv8Ime: { id: 'UsFIrc0vtXo', title: 'Reportage TV8 – IME', duration: '3:05' },
  sansDifference: {
    id: 'M9qsqfv3NeU',
    title: 'Identité Singulière #4 – SANS DIFFÉRENCE | Duo & Cédric Cola',
    duration: '1:21',
  },
  enfant: { id: 'UHBRt_9N34g', title: 'Identité Singulière #3 – Enfant | Groupe Enfants & Cédric Cola', duration: '2:30' },
  mosaique: {
    id: '7SjHx6rGoI0',
    title: 'Identité Singulière #2 – MOSAÏQUE | Groupe Adulte & Cédric Cola',
    duration: '2:32',
  },
  unique: { id: 'm8aVRqqxCeo', title: 'Identité Singulière #1 – UNIQUE | IME de Guise & Cédric Cola', duration: '2:52' },
} satisfies Record<string, Video>

/** Shorts YouTube de la MCN (vidéos verticales des ateliers). */
const shorts = {
  studio: {
    id: 'ct_aweiesFc',
    title: 'Bienvenue dans le studio de la Maison des cultures numériques de Forbach',
    duration: '0:08',
    vertical: true,
  },
  arcEnCiel: {
    id: '4SU0NIHKfS8',
    title: 'Atelier Dessins sur tablettes numériques à la Maison des cultures numériques de Forbach',
    duration: '0:10',
    vertical: true,
  },
  cielEtoile: { id: 'nOviIPuxpxQ', title: 'Dessine ton ciel étoilé sur tablette', duration: '0:15', vertical: true },
  realiteVirtuelle: { id: 'mAz_aH9-9Q4', title: 'Atelier réalité virtuelle à la Maison des Cultures Numériques', vertical: true },
  robotique: { id: 'ODT8Tk79Wfo', title: 'Petits pilotes, grands robots', duration: '0:04', vertical: true },
  jeuVideo: {
    id: 'kVnuEOF0R7s',
    title: 'Viens jouer… et créer à la Maison des Cultures Numériques !',
    duration: '0:11',
    vertical: true,
  },
} satisfies Record<string, Video>

export const site = {
  name: 'Maison des Cultures Numériques',
  shortName: 'MCN',
  city: 'Forbach',
  title: 'Rapport d’activité 2026',
  tagline: 'Découvrir, créer, transmettre et innover.',
  description:
    'Rapport d’activité 2026 de la Maison des Cultures Numériques de Forbach : ateliers scolaires, clubs, stages, conférences, inclusion numérique, entreprises et partenaires.',
  url: 'https://rapport-mcn-2026.vercel.app',
  youtube: 'https://www.youtube.com/@Maisondesculturesnum%C3%A9riques',
}

/** Tampon officiel « Tiers-lieu labellisé par la Région Grand Est » (SVG issu de label-tiers-lieux.grandest.fr). */
const labelTiersLieu: Logo = {
  name: 'Tiers-lieu labellisé par la Région Grand Est',
  src: '/images/logos/label-tiers-lieux-grand-est.svg',
  width: 170,
  height: 172,
}

export const logos = {
  mcn: logo('mcn', 'Maison des Cultures Numériques – Patricia Kaas', 800, 338),
  labelTiersLieu,
  forbach: logo('forbach', 'Ville de Forbach, humaniste et européenne', 800, 317),
}

export const heroPhoto = photo(
  'batiment-mcn',
  'Le bâtiment en brique de la Maison des Cultures Numériques, ancien conservatoire de Forbach',
  1024,
  747,
)

export const nav = [
  { id: 'missions', label: 'Missions' },
  { id: 'extrascolaire', label: 'Extrascolaire' },
  { id: 'scolaire', label: 'Scolaire' },
  { id: 'evenements', label: 'Événements' },
  { id: 'inclusion', label: 'Inclusion' },
  { id: 'entreprises', label: 'Entreprises' },
  { id: 'chiffres', label: 'Chiffres' },
  { id: 'partenaires', label: 'Partenaires' },
]

export const missions = {
  title: 'La culture numérique se vit à tous les âges et dans tous les contextes.',
  conclusion: 'Un même fil conducteur : rendre le numérique accessible, créatif et utile.',
  pillars: [
    { title: 'Apprendre', accent: 'violet', items: ['Ateliers scolaires', 'Clubs et stages'] },
    { title: 'Découvrir', accent: 'red', items: ['Journées à thème', 'Conférences & master class'] },
    { title: 'Accompagner', accent: 'yellow', items: ['Accès au numérique', 'Inclusion & éducation aux médias'] },
    {
      title: 'Innover',
      accent: 'magenta',
      items: ['Création d’applications', 'Livret VR', 'Bibliothèque numérique', 'Cartographie, algorithmes…'],
    },
  ] satisfies Card[],
}

export const extrascolaire = {
  title: 'Les activités extrascolaires',
  lead: 'Des rendez-vous réguliers et des temps forts pendant les vacances.',
  // Un carrousel de vidéos par catégorie. Remplacer les placeholders par les vraies vidéos de chaque activité.
  cards: [
    {
      title: 'Les clubs numériques',
      accent: 'violet',
      text: '8 clubs numériques jeunes chaque semaine, toute l’année.',
      activities: [
        { label: 'MAO', video: shorts.studio, poster: '/images/photos/club-mao.webp' },
        { label: 'Dessin manga sur tablette', video: shorts.arcEnCiel, poster: '/images/photos/short-arc-en-ciel.webp' },
        // Arts numériques = l'atelier réalité virtuelle.
        { label: 'Arts numériques', video: shorts.realiteVirtuelle, poster: '/images/photos/stage-vr.webp' },
        { label: 'Robotique', video: shorts.robotique },
        // En attente de vidéos : à réactiver quand elles seront disponibles.
        // { label: 'Impression 3D', video: placeholder.tv8Ime },
        // { label: 'Drones', video: placeholder.enfant },
      ],
    },
    {
      title: 'Les stages de vacances',
      accent: 'red',
      text: 'Des formats courts pour expérimenter, apprendre, créer et découvrir de nouvelles pratiques numériques.',
      activities: [
        { label: 'Stages de vacances', video: shorts.jeuVideo, poster: '/images/photos/short-jeu-video.webp' },
      ],
    },
    {
      title: 'Les réalisations',
      accent: 'yellow',
      text: 'Des créations menées avec nos publics, comme le clip « Unique » réalisé avec l’IME de Guise.',
      activities: [
        { label: 'Clip avec l’IME de Guise', video: placeholder.unique },
        // Retirés pour le moment : à réactiver avec de vraies vidéos.
        // { label: 'Développement', video: placeholder.sansDifference, poster: '/images/photos/nouveautes-launchpad.webp' },
        // { label: 'Web radio', video: placeholder.tv8Ime },
      ],
    },
  ] satisfies (Card & { activities: Activity[] })[],
  stats: [
    { prefix: '+', value: 150, label: 'ateliers numériques en un an', accent: 'violet' },
    { value: 8, label: 'clubs numériques jeunes par semaine', accent: 'magenta' },
    { value: 14, label: 'stages vacances en un an', accent: 'pink' },
  ] satisfies Stat[],
}

export const scolaire = {
  title: 'Les ateliers scolaires',
  lead: 'Accompagner les élèves dans la compréhension des outils, des usages et des enjeux du numérique.',
  steps: [
    { title: 'Initier', accent: 'violet', text: 'Premiers repères et découverte de la culture numérique.' },
    { title: 'Expérimenter', accent: 'yellow', text: 'Manipulation, création et pratique encadrée.' },
    { title: 'Comprendre', accent: 'magenta', text: 'Usages responsables, esprit critique et citoyenneté numérique.' },
  ] satisfies Card[],
  stats: [
    { prefix: '+', value: 20, label: 'classes', accent: 'pink' },
    { prefix: '+', value: 500, label: 'élèves de Forbach', accent: 'violet' },
  ] satisfies Stat[],
  conclusion: 'Une approche pédagogique active, adaptée aux âges et aux besoins des classes.',
  video: { id: '7SjHx6rGoI0', title: 'Identité Singulière #2 – MOSAÏQUE | Groupe Adulte & Cédric Cola' } satisfies Video,
  photos: [
    photo('scolaire-classe-1', 'Une classe assiste à une présentation sur grand écran à la MCN', 1210, 908),
    photo('scolaire-classe-2', 'Des élèves debout dans la salle informatique avec leur animateur', 1210, 908),
    photo('scolaire-classe-3', 'Des élèves travaillent en groupe autour d’une table', 807, 605),
  ],
}

export const programmes = {
  title: 'Les grands programmes scolaires',
  lead: 'Des parcours structurants, construits avec les partenaires institutionnels.',
  partnersTitle: 'Partenaires',
  partners: ['Cités éducatives', 'Région Grand Est'],
  cards: [
    { title: 'Découverte des métiers', accent: 'violet', text: 'Explorer les métiers et les filières du numérique.' },
    { title: 'IA & parentalité', accent: 'magenta', text: 'Accompagner les familles face aux usages de l’IA.' },
    { title: 'Inclusion numérique', accent: 'orange', text: 'Réduire les inégalités d’accès et de pratiques.' },
    { title: 'Éducation aux médias', accent: 'red', text: 'Développer l’esprit critique et vérifier l’information.' },
  ] satisfies Card[],
  logos: [
    logo('cites-educatives', 'Les Cités éducatives', 580, 259),
    logo('prefet-grand-est', 'Préfet de la région Grand Est', 392, 352),
    logo('region-grand-est', 'La Région Grand Est', 800, 245),
    logo('education-nationale', 'Ministère de l’Éducation nationale et de la Jeunesse', 369, 463),
  ],
}

export const themes = {
  title: 'Les journées à thème',
  cards: [
    {
      title: 'Journée internationale des droits des femmes',
      accent: 'violet',
      text: 'Mettre en lumière les parcours et la place des femmes dans le numérique.',
    },
    {
      title: 'Portes ouvertes',
      accent: 'yellow',
      text: 'Faire découvrir les espaces, les activités et les possibilités de la MCN.',
    },
    {
      title: 'Journées franco-allemandes',
      accent: 'magenta',
      text: 'Créer des passerelles culturelles et numériques entre les publics.',
    },
  ] satisfies Card[],
  stat: { prefix: '+', value: 18, label: 'événements', accent: 'pink' } satisfies Stat,
  video: { id: 'M9qsqfv3NeU', title: 'Identité Singulière #4 – SANS DIFFÉRENCE | Duo & Cédric Cola' } satisfies Video,
  photos: [
    photo('journee-droits-femmes', 'Exposition de portraits de femmes du numérique', 1229, 922),
    photo('journee-franco-allemande', 'Public assis lors d’une rencontre à la MCN', 896, 672),
  ],
}

export const conferences = {
  title: 'Conférences & master class',
  lead: 'Faire circuler les idées, éclairer les transformations et nourrir le débat.',
  video: { id: '7SjHx6rGoI0', title: 'Identité Singulière #2 – MOSAÏQUE | Groupe Adulte & Cédric Cola' } satisfies Video,
  cards: [
    {
      title: 'Conférences',
      accent: 'violet',
      items: ['Gilles Babinet', 'Conférences et échanges autour du numérique et de l’IA'],
    },
    {
      title: 'Rencontres & culture',
      accent: 'yellow',
      items: ['Antoine Hummel', 'Journée franco-allemande', 'Master class Diffuse'],
    },
    {
      title: 'IA & économie',
      accent: 'magenta',
      items: ['Intelligence artificielle et industrie', 'Enjeux pour les PME / TPE', 'Usages, opportunités et vigilance'],
    },
  ] satisfies Card[],
  photos: [
    photo('conference-gilles-babinet', 'Gilles Babinet en conférence derrière un pupitre', 1260, 840),
    photo('affiche-antoine-hummel', 'Affiche de la rencontre avec Antoine Hummel', 544, 672),
    photo('ia-economie', 'Une démonstration sur grand écran lors d’une session IA & économie', 689, 918),
  ],
}

export const acces = {
  title: 'L’accès au numérique',
  lead: 'Des projets adaptés pour que chacun trouve sa place dans le numérique.',
  cards: [
    { title: 'Club Barabino', accent: 'violet', text: 'Ateliers et accompagnement' },
    { title: 'France Travail', accent: 'red', text: 'Numérique et insertion professionnelle' },
    { title: 'École de la 2e chance', accent: 'yellow', text: 'Découverte et compétences numériques' },
    { title: 'IME', accent: 'magenta', text: 'Projets adaptés et inclusion' },
  ] satisfies Card[],
  photos: [
    photo('acces-club-barabino', 'Un atelier d’accompagnement au numérique avec le club Barabino', 615, 461),
    photo('acces-groupe-1', 'Un groupe de participants pose devant une kakémono de la MCN', 1260, 812),
    photo('acces-groupe-2', 'Un groupe de jeunes déguisés pendant un atelier créatif', 1260, 832),
    photo('acces-groupe-3', 'Portrait de groupe sur fond noir réalisé en atelier', 1260, 884),
  ],
  videos: [
    { id: 'UsFIrc0vtXo', title: 'Reportage TV8 – IME' },
    { id: 'm8aVRqqxCeo', title: 'Identité Singulière #1 – UNIQUE | IME de Guise & Cédric Cola' },
  ] satisfies Video[],
}

export const entreprises = {
  title: 'La MCN au service des entreprises',
  lead: 'Des formats dédiés aux professionnels, aux équipes et aux acteurs économiques.',
  video: { id: 'UsFIrc0vtXo', title: 'Reportage TV8 – IME' } satisfies Video,
  cards: [
    { title: 'Séminaires IA entreprise', accent: 'violet', text: 'Spinalia et Virtuosia' },
    { title: 'Cafés IA', accent: 'magenta', text: 'Échanges autour des usages de l’intelligence artificielle' },
    { title: 'France Travail', accent: 'red', text: 'Actions et accompagnement des publics' },
    { title: 'CHU de Sarreguemines', accent: 'yellow', text: 'Pépinière et santé' },
    {
      title: 'Master class Société Diffuse',
      accent: 'pink',
      text: 'Dans les coulisses de la conception artistique et technique',
    },
  ] satisfies Card[],
  photos: [
    photo('entreprises-seminaire', 'Une salle comble pendant un séminaire IA pour les entreprises', 1229, 869),
    photo('entreprises-cafe-ia', 'Des professionnels échangent autour d’une table lors d’un café IA', 1024, 768),
  ],
}

export const organisation = {
  title: 'Une organisation en trois niveaux',
  lead: 'Une chaîne de valeur qui relie vision, conception et réalisation.',
  levels: [
    { title: 'Innovations technologiques', text: 'Créations d’applications', accent: 'violet' },
    { title: 'Ingénierie pédagogique', text: 'Concevoir des expériences d’apprentissage', accent: 'yellow' },
    { title: 'Ingénierie de projets', text: 'Programmes innovants Made in Maison des Cultures Numériques', accent: 'magenta' },
  ] satisfies Card[],
  qr: {
    ...logo('qr-bibliotheque-virtuelle', 'QR code de la bibliothèque virtuelle de la MCN', 360, 474),
    caption: 'Bibliothèque virtuelle',
  },
}

export const chiffres = {
  title: 'L’année en chiffres',
  lead: 'Quelques indicateurs pour mesurer l’activité et son rayonnement.',
  stats: [
    { prefix: '+ de ', value: 2000, label: 'participants accueillis', accent: 'violet' },
    { value: 134, label: 'adhésions individuelles', accent: 'orange' },
    { prefix: 'Environ ', value: 150, label: 'ateliers / clubs', detail: 'de 1 à 3 h', accent: 'magenta' },
    { prefix: '+ de ', value: 20, label: 'classes et groupes', accent: 'red' },
    { value: 18, label: 'événements organisés', detail: 'et bien d’autres à venir', accent: 'violet' },
    { prefix: '+ de ', value: 40, label: 'partenaires mobilisés', accent: 'orange' },
    {
      value: 17,
      label: 'articles de presse et reportages vidéo',
      detail: 'France 3, TV8, Radio Mélodie…',
      accent: 'magenta',
    },
    { prefix: '+', value: 700, label: 'abonnés sur les réseaux', detail: 'Instagram, Facebook, YouTube…', accent: 'red' },
    { prefix: '+ de ', value: 15, label: 'master class, conférences et séminaires', accent: 'violet' },
  ] satisfies Stat[],
}

export const partenaires = {
  title: 'Un réseau de partenaires engagés',
  lead: 'La dynamique de la Maison des Cultures Numériques s’appuie sur des coopérations locales et institutionnelles.',
  logos: [
    logo('le-carreau', 'Le Carreau, scène nationale de Forbach et de l’Est mosellan', 656, 109),
    logo('digilor', 'Digilor', 467, 169),
    logo('nobatech', 'Nobatech – No Barrier Technologies', 572, 218),
    logo('partenaire-a', 'Partenaire', 320, 320),
    logo('baby-love', 'Baby Love', 96, 96),
    logo('cross-care-data-lab', 'Cross Care Data Lab', 463, 335),
    logo('cites-educatives', 'Les Cités éducatives', 580, 259),
    logo('prefet-grand-est', 'Préfet de la région Grand Est', 392, 352),
    logo('spinalia', 'Spinalia', 469, 285),
    logo('us-production', 'Univers Sound Production', 397, 397),
    logo('autonome', 'Autonome, librairie-pâtisserie', 340, 332),
    logo('diffuse', 'Diffuse', 413, 214),
    logo('virtuosia', 'Virtuosia', 390, 100),
    logo('lyovatech', 'LyovaTech', 476, 100),
    logo('uttopia', 'Uttopia', 662, 117),
    logo('region-grand-est', 'La Région Grand Est', 800, 245),
    logo('forbach-bleu', 'Ville de Forbach', 525, 268),
    logo('france-travail', 'France Travail', 534, 266),
    logo('mediatheque-bichelberger', 'Médiathèque Roger Bichelberger', 375, 107),
    labelTiersLieu,
  ],
}

export const reconnaissance = {
  title: 'Une reconnaissance institutionnelle déjà forte, vitrine du territoire',
  lead: 'La dynamique et l’expertise de la Maison des Cultures Numériques reconnues et rayonnantes.',
  items: [
    {
      logo: labelTiersLieu,
      title: 'Obtention du label en 2026',
      text: 'Tiers-lieu labellisé par la Région Grand Est.',
    },
    {
      logo: logo('region-grand-est', 'La Région Grand Est', 800, 245),
      title: 'Lancement d’un grand programme scolaire en 2027',
      text: 'Métiers du numérique (12 classes de 4e).',
    },
    {
      logo: logo('universite-lorraine', 'Université de Lorraine', 344, 164),
      title: 'Invitation aux concertations et actions en 2027',
      text: 'Avec l’Université de Lorraine.',
    },
  ],
}

/** Toutes les vidéos de la page, pour les données structurées. */
export const allVideos: Video[] = [
  ...extrascolaire.cards.flatMap((card) => card.activities.map((activity) => activity.video)),
  scolaire.video,
  themes.video,
  conferences.video,
  ...acces.videos,
  entreprises.video,
].filter((v, i, list) => list.findIndex((o) => o.id === v.id) === i)
