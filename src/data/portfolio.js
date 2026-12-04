// Données centralisées du portfolio TchatzDev — Samson Adjaho.
// Les informations projet reflètent l'état réel des dépôts et des sites déployés.

export const siteConfig = {
  name: 'Samson Adjaho',
  brand: 'TchatzDev',
  url: 'https://samsonadjaho.vercel.app',
  location: 'Porto-Novo, Bénin',
  role: 'Développeur web & logiciel',
};

export const contact = {
  email: 'gsamsonadjaho18@gmail.com',
  whatsapp: 'https://wa.me/2290155741070',
  whatsappNumber: '+229 01 55 74 10 70',
  facebook: 'https://www.facebook.com/profile.php?id=61593514138547',
  github: 'https://github.com/Adjaho-Samson',
  location: 'Porto-Novo, Bénin',
};

// Endpoint public du formulaire de contact (edge function Supabase, sans secret côté client).
export const contactEndpoint = 'https://vnigloxddrbuputsgydz.supabase.co/functions/v1/contact';
// Clé « publishable » Supabase : conçue pour être publique, la sécurité repose sur la RLS
// et la edge function. Aucune clé service_role ni secret n'est exposée ici.
export const contactApiKey = 'sb_publishable_KfFERKL-uIXx8d67mVMNFA_RmQMi6e7';

export const navLinks = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/projets', label: 'Réalisations' },
  { to: '/creation-de-contenu', label: 'Création de contenu' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

// Compétences : cinq groupes, logos authentiques uniquement (devicon).
export const skillGroups = [
  { id: 'frontend', title: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript'] },
  { id: 'backend', title: 'Backend', skills: ['PHP', 'Python'] },
  { id: 'apps', title: 'Développement d’applications', skills: ['Kotlin'] },
  { id: 'databases', title: 'Bases de données', skills: ['MySQL', 'MariaDB'] },
  { id: 'tools', title: 'Outils et environnements', skills: ['Git', 'Linux'] },
];

export const techLogoFiles = {
  HTML: 'html',
  CSS: 'css',
  JavaScript: 'javascript',
  PHP: 'php',
  Python: 'python',
  Kotlin: 'kotlin',
  MySQL: 'mysql',
  MariaDB: 'mariadb',
  Git: 'git',
  Linux: 'linux',
};

export const projects = [
  {
    id: 'tchatzklassio',
    slug: 'tchatzklassio',
    title: 'TchatzKlassio',
    group: 'web',
    category: 'Plateforme éducative',
    status: 'Déployé',
    statusType: 'live',
    featured: true,
    highlight: 'Accès sans compte étudiant',
    accent: '#2E4374',
    surface: '#EDF1F9',
    domain: 'tchatzklassio.vercel.app',
    screenshot: '/images/projects/tchatzklassio.webp',
    screenshotAlt: 'Interface réelle de TchatzKlassio : accueil de la plateforme de documents de classe.',
    description:
      'Plateforme éducative de partage de ressources pédagogiques : cours, TD et exercices organisés par matière, accessibles sans compte étudiant.',
    problem:
      'Dans les groupes de messagerie comme WhatsApp, les supports de cours, TD et exercices se perdent rapidement au milieu des discussions quotidiennes.',
    objective:
      'Centraliser tous les documents pédagogiques d’une classe par matière, avec un accès immédiat pour les étudiants et un dépôt simple pour les enseignants.',
    solution:
      'Une application web installable (PWA) où un responsable crée l’espace de classe, les étudiants rejoignent avec un simple code sans email ni mot de passe, et les enseignants déposent leurs fichiers via un lien de publication privé par matière.',
    features: [
      'Création d’espace de classe et gestion des matières par le responsable',
      'Accès étudiant par code, sans compte, sans email ni mot de passe',
      'Liens de publication privés permettant aux enseignants de déposer les fichiers',
      'Classement clair des cours, TD et exercices par matière',
      'Application installable (PWA) avec consultation hors connexion',
    ],
    technologies: ['React', 'JavaScript', 'Supabase', 'PWA'],
    url: 'https://tchatzklassio.vercel.app/',
  },
  {
    id: 'tchatz-music',
    slug: 'tchatz-music',
    title: 'Tchatz Music',
    group: 'app',
    category: 'Application Android',
    status: 'Application Android native',
    statusType: 'android',
    featured: false,
    highlight: '100 % hors ligne',
    accent: '#7B1E2B',
    surface: '#F7ECEE',
    domain: 'Android · Kotlin',
    screenshot: null,
    logo: '/images/projects/tchatz-music-logo.png',
    screenshotAlt: 'Emplacement réservé pour une capture réelle de l’application Android Tchatz Music.',
    description:
      'Application Android native développée en Kotlin pour la lecture de fichiers musicaux locaux, entièrement fonctionnelle hors ligne, sans compte ni publicité.',
    problem:
      'De nombreux lecteurs musicaux imposent des comptes, une connexion constante ou des publicités intrusives alors que l’utilisateur souhaite simplement écouter sa bibliothèque locale.',
    objective:
      'Proposer un lecteur musical Android natif, léger, respectueux de la vie privée et entièrement fonctionnel hors ligne.',
    solution:
      'Une application Kotlin native (Jetpack Compose) qui lit directement les fichiers audio de l’appareil via MediaStore et ExoPlayer/Media3, sans serveur externe, sans publicité et sans permission Internet.',
    features: [
      'Bibliothèque automatique depuis MediaStore (titres, artistes, albums, pochettes)',
      'Lecture réelle via ExoPlayer/Media3 : pause, précédent/suivant, aléatoire, répétition',
      'File d’attente, favoris, playlists et historique persistants (Room)',
      'Contrôles système, écran verrouillé, casques et Bluetooth via MediaSession',
      'Recherche et tri, fonctionnement 100 % hors ligne, sans compte ni publicité',
    ],
    technologies: ['Kotlin', 'Android', 'Jetpack Compose', 'Media3'],
    url: '',
    note:
      'Application distribuée sous forme d’APK (non publiée sur le Play Store). La validation finale sur appareils réels est en cours. Aucune URL publique n’est disponible pour cette application.',
  },
  {
    id: 'speedtype',
    slug: 'speedtype',
    title: 'SpeedType',
    group: 'app',
    category: 'Application d’entraînement',
    status: 'Déployé',
    statusType: 'live',
    featured: false,
    highlight: 'Sessions de 15 s à 120 s',
    accent: '#3F6212',
    surface: '#F0F5E8',
    domain: 'speedtype-tau.vercel.app',
    screenshot: '/images/projects/speedtype.webp',
    screenshotAlt: 'Interface réelle de SpeedType : test de frappe avec WPM, précision et records.',
    description:
      'Application d’entraînement à la vitesse et à la précision de frappe au clavier, avec mesure en temps réel (WPM), précision et suivi des records.',
    problem:
      'S’entraîner régulièrement à la dactylographie demande un outil léger, réactif et sans distraction qui mesure fidèlement la progression.',
    objective:
      'Aider les utilisateurs à améliorer leur vitesse de frappe et leur précision grâce à des sessions chronométrées claires et un suivi local des records.',
    solution:
      'Une interface épurée avec chronomètre déclenché dès la première frappe, choix de durées (15 s, 30 s, 60 s, 120 s) et calcul en temps réel du WPM, de la précision et des erreurs.',
    features: [
      'Calcul en temps réel des mots par minute (WPM) et de la précision',
      'Plusieurs durées d’exercice : 15 s, 30 s, 60 s et 120 s',
      'Suivi des records personnels enregistrés localement',
      'Démarrage automatique à la première touche pressée',
      'Bilan de fin de session et installation possible (PWA, hors ligne)',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PWA'],
    url: 'https://speedtype-tau.vercel.app/',
  },
  {
    id: 'classtrack',
    slug: 'classtrack',
    title: 'ClassTrack',
    group: 'app',
    category: 'Gestion des présences',
    status: 'En développement',
    statusType: 'wip',
    featured: false,
    highlight: 'QR dynamique + vérification GPS',
    accent: '#1F4E5F',
    surface: '#EAF2F5',
    domain: 'classtrack-gilt.vercel.app',
    screenshot: '/images/projects/classtrack.webp',
    screenshotAlt: 'Interface réelle de ClassTrack : page de connexion et présentation du pointage par QR Code.',
    description:
      'Application de gestion des présences étudiantes avec séances, pointage par QR Code dynamique et vérification GPS du responsable.',
    problem:
      'Le suivi des présences en cours reste souvent manuel et peu fiable, avec des risques d’erreur ou de pointage à distance.',
    objective:
      'Automatiser et fiabiliser le pointage des présences grâce à des séances, un QR Code dynamique et une vérification de la position du responsable.',
    solution:
      'Une application PHP / MariaDB avec un frontend JavaScript sans framework : authentification serveur, espaces administrateur / responsable / étudiant, et un module de pointage par QR Code dynamique avec géolocalisation.',
    features: [
      'Authentification serveur avec sessions, rôles et jetons Bearer sécurisés',
      'Tableau de bord administrateur et gestion des classes',
      'Gestion des comptes étudiants et responsables de classe',
      'Module de séances, QR Code dynamique et scan (en cours de développement)',
      'Vérification GPS serveur et historiques de présence (en cours de développement)',
    ],
    technologies: ['PHP', 'MariaDB', 'JavaScript'],
    url: 'https://classtrack-gilt.vercel.app/',
    note:
      'Projet en développement : l’authentification, le tableau de bord et la gestion des classes sont opérationnels ; les modules de séances, de QR dynamique, de scan et de GPS serveur sont en cours d’implémentation.',
  },
  {
    id: 'tchatzsafe',
    slug: 'tchatzsafe',
    title: 'TchatzSafe',
    group: 'web',
    category: 'Sensibilisation cybersécurité',
    status: 'Déployé',
    statusType: 'live',
    featured: true,
    highlight: '17 formations accessibles',
    accent: '#9F1239',
    surface: '#FBEAEE',
    domain: 'tchatzsafe.vercel.app',
    screenshot: '/images/projects/tchatzsafe.webp',
    screenshotAlt: 'Interface réelle de TchatzSafe : plateforme de sensibilisation à la cybersécurité.',
    description:
      'Plateforme de sensibilisation à la cybersécurité pour débutants : reconnaître les arnaques numériques et protéger ses comptes, ses données et son argent.',
    problem:
      'Beaucoup d’utilisateurs ne savent pas reconnaître les arnaques numériques (phishing, faux emplois, fraudes Mobile Money) et manquent de repères simples pour se protéger.',
    objective:
      'Rendre les bons réflexes de sécurité accessibles à tous, sans jargon, avec des situations proches du quotidien en Afrique francophone.',
    solution:
      'Une plateforme gratuite et sans inscription qui propose une bibliothèque de menaces, des formations courtes, des quiz interactifs et des conseils pratiques, avec une progression enregistrée sur l’appareil.',
    features: [
      'Bibliothèque de menaces : fraudes Mobile Money, faux emplois, phishing, faux investissements',
      '17 formations courtes pour débutants, sans prérequis techniques',
      'Quiz interactifs pour tester ses réflexes face à des situations fictives',
      'Conseils pratiques et progression enregistrée localement',
      'Analyse de menace et fonctionnement installable / hors connexion (PWA)',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PWA'],
    url: 'https://tchatzsafe.vercel.app/',
  },
  {
    id: 'trinahook',
    slug: 'trinahook',
    title: 'TrinaHook',
    group: 'web',
    category: 'Site vitrine & commande',
    status: 'Déployé',
    statusType: 'live',
    featured: false,
    highlight: '100 % fait main',
    accent: '#6D28D9',
    surface: '#F1ECFA',
    domain: 'trinahook.vercel.app',
    screenshot: '/images/projects/trinahook.webp',
    screenshotAlt: 'Interface réelle de TrinaHook : site de créations en crochet faites main.',
    description:
      'Site de présentation et de vente de vêtements en crochet faits main, réalisé dans le cadre d’une collaboration avec une artisane.',
    problem:
      'Une activité artisanale de créations faites main a besoin d’une vitrine crédible pour présenter ses pièces et faciliter la commande.',
    objective:
      'Mettre en valeur le savoir-faire artisanal, présenter les collections et permettre une commande simple, y compris sur mesure.',
    solution:
      'Un site vitrine moderne qui présente les créations et univers de la marque, met en avant le fait main et oriente la commande vers WhatsApp, avec une possibilité de pièce sur mesure.',
    features: [
      'Présentation des collections et créations faites main',
      'Mise en valeur du savoir-faire artisanal et des pièces sur mesure',
      'Commande simplifiée via WhatsApp',
      'Design responsive adapté aux mobiles, tablettes et ordinateurs',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://trinahook.vercel.app/',
  },
  {
    id: 'royal-group',
    slug: 'royal-group',
    title: 'Royal Group',
    group: 'web',
    category: 'Site événementiel',
    status: 'Déployé',
    statusType: 'live',
    featured: false,
    highlight: 'Réservation via WhatsApp',
    accent: '#854D0E',
    surface: '#F8F1E4',
    domain: 'royalgroupe.vercel.app',
    screenshot: '/images/projects/royalgroup.webp',
    screenshotAlt: 'Interface réelle de Royal Group : site événementiel avec concerts et réservation.',
    description:
      'Site lié au groupe Royal Group et à ses activités événementielles : concerts, spectacles, soirées festives et grandes rencontres.',
    problem:
      'Un groupe événementiel a besoin d’une présence en ligne pour présenter ses activités, annoncer ses événements et faciliter la réservation.',
    objective:
      'Offrir une vitrine immersive de l’univers du groupe, mettre en avant les prochains événements et simplifier la réservation de tickets.',
    solution:
      'Un site vitrine événementiel avec une identité forte, la mise en avant du prochain événement (compte à rebours), une galerie d’événements et une réservation de tickets directement via WhatsApp.',
    features: [
      'Présentation du groupe et de ses activités événementielles',
      'Mise en avant du prochain événement avec compte à rebours',
      'Galerie d’événements et d’ambiances',
      'Réservation de tickets via WhatsApp avec message prérempli',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://royalgroupe.vercel.app/',
  },
];

export const projectFilters = [
  { id: 'all', label: 'Tous les projets' },
  { id: 'web', label: 'Sites web' },
  { id: 'app', label: 'Applications' },
];

export const services = [
  {
    id: 'sites-web',
    title: 'Création de sites web',
    need: 'Vous avez besoin d’une présence en ligne professionnelle, rapide et adaptée à tous les écrans.',
    solution:
      'Conception et développement complet de sites web sur mesure, avec une architecture propre, un design soigné et une base technique optimisée pour le référencement.',
    value: 'Une image crédible dès la première visite et une plateforme durable que vous pouvez faire évoluer.',
    cta: 'Démarrer un site web',
  },
  {
    id: 'sites-vitrines',
    title: 'Création de sites vitrines',
    need: 'Vous souhaitez présenter votre entreprise, vos services ou votre activité de manière claire et convaincante.',
    solution:
      'Réalisation de sites vitrines structurés pour mettre en valeur votre offre, rassurer vos prospects et faciliter la prise de contact.',
    value: 'Vos visiteurs comprennent immédiatement ce que vous proposez et savent comment vous joindre.',
    cta: 'Créer mon site vitrine',
  },
  {
    id: 'portfolios',
    title: 'Création de portfolios professionnels',
    need: 'Vous voulez exposer vos réalisations, votre parcours et votre savoir-faire avec une identité qui vous ressemble.',
    solution:
      'Création de portfolios sur mesure mettant en scène vos projets, vos compétences et votre personnalité professionnelle.',
    value: 'Un espace personnel distinctif qui valorise concrètement votre travail auprès des recruteurs et clients.',
    cta: 'Concevoir mon portfolio',
  },
  {
    id: 'solutions-web',
    title: 'Développement de solutions web personnalisées',
    need: 'Un outil standard ne répond pas à votre organisation ou à vos besoins métiers spécifiques.',
    solution:
      'Développement d’applications web interactives, d’espaces de gestion, de tableaux de bord ou d’outils internes adaptés à votre fonctionnement.',
    value: 'Un gain de temps quotidien grâce à un outil pensé exactement pour votre usage réel.',
    cta: 'Discuter d’une solution web',
  },
  {
    id: 'applications-logiciels',
    title: 'Développement d’applications et de logiciels',
    need: 'Vous envisagez une application mobile Android ou un logiciel dédié à un usage précis, même hors connexion.',
    solution:
      'Conception et développement d’applications Android natives en Kotlin ou d’outils logiciels légers, fiables et centrés sur l’utilisateur.',
    value: 'Des outils réactifs, autonomes et adaptés aux contraintes réelles de vos utilisateurs.',
    cta: 'Parler d’une application',
  },
  {
    id: 'accompagnement',
    title: 'Accompagnement et conseils pour les projets numériques',
    need: 'Vous avez une idée de projet numérique mais vous hésitez sur les choix techniques, la structure ou les priorités.',
    solution:
      'Échange structuré pour clarifier vos objectifs, définir les fonctionnalités essentielles et choisir une approche technique réaliste.',
    value: 'Vous avancez avec une vision claire, en évitant les choix techniques inadaptés ou coûteux.',
    cta: 'Demander un accompagnement',
  },
];

export const contentCreation = {
  followers: '5,3K',
  // Photo de profil Facebook réelle : à fournir par Samson. Ne jamais inventer d'image.
  // Tant qu'elle n'est pas fournie, le portrait officiel du portfolio sert d'attente,
  // avec une mention visible « à compléter » sur la page.
  photo: null,
  // Date de début de la création de contenu : à confirmer par Samson. Ne pas inventer.
  since: null,
  text:
    'Au-delà du code, je partage aussi mes expériences, mes réflexions et quelques situations du quotidien numérique. J’aime raconter ce que je vis et ce que je découvre avec une touche d’humour, parce que la technologie n’a pas toujours besoin d’être racontée sérieusement.',
};
