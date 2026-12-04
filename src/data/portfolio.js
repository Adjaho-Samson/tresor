export const skills = [
  {
    name: 'HTML',
    label: 'Structure sémantique, accessibilité & SEO',
    level: 90,
    tag: 'Frontend',
  },
  {
    name: 'CSS',
    label: 'Interfaces modernes, responsive design & animations',
    level: 90,
    tag: 'Design UI',
  },
  {
    name: 'JavaScript',
    label: 'Logique interactive, applications web & écosystème React',
    level: 80,
    tag: 'Web & App',
  },
  {
    name: 'Kotlin',
    label: 'Développement d’applications Android natives',
    level: 50,
    tag: 'Mobile',
  },
  {
    name: 'Python',
    label: 'Programmation, scripts & exploration logique',
    level: 50,
    tag: 'Logiciel',
  },
];

export const projects = [
  {
    id: 'tchatzklassio',
    title: 'TchatzKlassio',
    category: 'Éducation',
    status: 'En ligne',
    statusType: 'live',
    featured: true,
    accent: '#2E4374',
    surface: '#EDF1F9',
    domain: 'tchatzklassio.vercel.app',
    description:
      'Plateforme orientée vers l’éducation et le partage de ressources pédagogiques : cours, TD et exercices organisés par matière, sans compte étudiant.',
    problem:
      'Dans les groupes de messagerie comme WhatsApp, les supports de cours, TD et exercices se perdent rapidement au milieu des discussions quotidiennes.',
    objective:
      'Centraliser tous les documents pédagogiques d’une classe par matière, avec un accès immédiat pour les étudiants et un dépôt simple pour les enseignants.',
    solution:
      'Création d’une application web installable (PWA) où un responsable crée l’espace de classe, les étudiants rejoignent avec un simple code sans email ni mot de passe, et les enseignants déposent leurs fichiers via un lien de publication privé par matière.',
    features: [
      'Création d’espace de classe et gestion des matières par le responsable',
      'Accès étudiant par code, sans compte, sans email ni mot de passe',
      'Liens de publication privés permettant aux enseignants de déposer les fichiers',
      'Classement clair des cours, TD et exercices par matière',
      'Application installable (PWA) avec consultation hors connexion',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PWA'],
    url: 'https://tchatzklassio.vercel.app/',
    image: '',
  },
  {
    id: 'tchatz-music',
    title: 'Tchatz Music',
    category: 'Application Mobile',
    status: 'Application Android',
    statusType: 'open',
    featured: false,
    accent: '#4A2C40',
    surface: '#F5EEF3',
    domain: 'Application Android native',
    description:
      'Application Android native développée avec Kotlin, destinée à la lecture de fichiers musicaux locaux et au fonctionnement hors ligne.',
    problem:
      'De nombreux lecteurs musicaux imposent des comptes, une connexion constante ou des publicités intrusives alors que l’utilisateur souhaite simplement écouter sa bibliothèque locale.',
    objective:
      'Proposer un lecteur musical Android natif, léger, respectueux de la vie privée et entièrement fonctionnel hors ligne.',
    solution:
      'Développement en Kotlin d’une application Android dédiée à la lecture directe des fichiers musicaux stockés sur l’appareil, sans serveur externe ni publicité.',
    features: [
      'Lecture fluide des fichiers musicaux stockés localement sur l’appareil',
      'Fonctionnement 100 % hors ligne',
      'Aucun compte utilisateur obligatoire',
      'Aucun serveur externe requis',
      'Expérience garantie sans publicité',
    ],
    technologies: ['Kotlin', 'Android'],
    url: '',
    image: '',
  },
  {
    id: 'speedtype',
    title: 'SpeedType',
    category: 'Application Web',
    status: 'En ligne',
    statusType: 'live',
    featured: false,
    accent: '#8B4513',
    surface: '#F9F0E6',
    domain: 'speedtype-tau.vercel.app',
    description:
      'Application d’entraînement à la vitesse et à la précision de frappe au clavier avec mesure en temps réel (WPM), précision et suivi des records.',
    problem:
      'S’entraîner régulièrement à la dactylographie demande un outil léger, réactif et sans distraction qui mesure fidèlement la progression.',
    objective:
      'Aider les utilisateurs à améliorer leur vitesse de frappe et leur précision grâce à des sessions chronométrées claires et un suivi local des records.',
    solution:
      'Développement d’une interface épurée avec chronomètre déclenché dès la première frappe, choix de durées (15s, 30s, 60s, 120s) et calcul en temps réel du WPM, de la précision et des erreurs.',
    features: [
      'Calcul en temps réel des mots par minute (WPM) et de la précision',
      'Plusieurs durées d’exercice au choix : 15s, 30s, 60s et 120s',
      'Suivi des records personnels enregistrés localement',
      'Démarrage automatique à la première touche pressée',
      'Bilan de fin de session avec WPM, précision et nombre d’erreurs',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://speedtype-tau.vercel.app/',
    image: '',
  },
  {
    id: 'classtrack',
    title: 'ClassTrack',
    category: 'Application Web',
    status: 'En développement',
    statusType: 'wip',
    featured: true,
    accent: '#7B1E2B',
    surface: '#F7ECEE',
    domain: 'Projet en développement',
    description:
      'Application de gestion des présences étudiantes avec gestion des classes, sessions, QR codes dynamiques et vérification GPS.',
    problem:
      'Le suivi manuel des présences sur papier prend du temps, favorise les erreurs de saisie et reste vulnérable aux émargements par procuration dans les établissements.',
    objective:
      'Offrir un système structuré permettant aux responsables et enseignants de gérer les classes, ouvrir des sessions de présence et enregistrer les présences et retards de façon fiable.',
    solution:
      'Développement d’une application web combinant gestion des classes et des étudiants, génération de QR codes dynamiques par session, vérification de position GPS et suivi des présences/retards en base MariaDB.',
    features: [
      'Gestion des classes et des listes d’étudiants',
      'Création et suivi des sessions de présence',
      'QR codes dynamiques pour limiter les fraudes',
      'Vérification GPS lors de l’émargement',
      'Enregistrement automatique des présences et des retards',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MariaDB'],
    url: '',
    image: '',
  },
  {
    id: 'tchatzsafe',
    title: 'TchatzSafe',
    category: 'Éducation',
    status: 'En ligne',
    statusType: 'live',
    featured: true,
    accent: '#234E52',
    surface: '#EAF3F3',
    domain: 'tchatzsafe.vercel.app',
    description:
      'Plateforme de sensibilisation à la cybersécurité destinée aux débutants : menaces courantes, formations progressives et quiz interactifs.',
    problem:
      'Les arnaques numériques (phishing, fraudes Mobile Money, faux emplois, liens suspects) touchent de nombreux utilisateurs qui manquent de ressources simples et sans jargon pour s’en protéger.',
    objective:
      'Rendre les bons réflexes de sécurité numérique accessibles à tous, gratuitement et sans inscription, à travers des situations concrètes.',
    solution:
      'Conception d’une plateforme web pédagogique regroupant une bibliothèque de menaces, 17 formations progressives, des quiz interactifs et un suivi de progression enregistré localement sur l’appareil.',
    features: [
      'Bibliothèque de menaces courantes (Mobile Money, phishing, faux comptes)',
      '17 formations pédagogiques accessibles sans prérequis technique',
      'Quiz interactifs pour tester ses réflexes face aux messages suspects',
      'Conseils pratiques et ressources publiques de vérification',
      'Progression sauvegardée localement sur l’appareil, sans inscription',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PWA'],
    url: 'https://tchatzsafe.vercel.app/',
    image: 'https://tchatzsafe.vercel.app/assets/illustrations/hero-vigilance.jpg',
    imageAlt: 'Aperçu de TchatzSafe, plateforme de sensibilisation à la cybersécurité',
  },
  {
    id: 'trinahook',
    title: 'TrinaHook',
    category: 'Site Vitrine',
    status: 'En ligne',
    statusType: 'live',
    featured: false,
    accent: '#7C4A3A',
    surface: '#F7EFEA',
    domain: 'trinahook.vercel.app',
    description:
      'Site web de présentation et de vente de vêtements faits main au crochet, réalisé dans le cadre d’une collaboration.',
    problem:
      'Présenter des créations artisanales uniques au crochet et faciliter la prise de commande sur mesure auprès des clients.',
    objective:
      'Offrir une vitrine élégante mettant en valeur les collections (femmes, hommes, enfants, accessoires) avec un parcours de commande simple sur WhatsApp.',
    solution:
      'Conception collaborative d’un site vitrine responsive mettant en avant les univers, les créations faites main et un lien direct de commande personnalisée.',
    features: [
      'Présentation des collections par univers (Femmes, Hommes, Enfants, Accessoires)',
      'Galerie des pièces uniques faites main au crochet',
      'Commande directe et demande sur mesure via WhatsApp',
      'Design chaleureux adapté aux mobiles et ordinateurs',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://trinahook.vercel.app/',
    image: 'https://trinahook.vercel.app/Images/img2.jpeg',
    imageAlt: 'Aperçu de TrinaHook, créations de vêtements faits main au crochet',
  },
  {
    id: 'royal-group',
    title: 'Royal Group',
    category: 'Site Vitrine',
    status: 'En ligne',
    statusType: 'live',
    featured: false,
    accent: '#9A7B2C',
    surface: '#F6F2E7',
    domain: 'royalgroupe.vercel.app',
    description:
      'Site web consacré à la présentation des activités, de la vision et des événements de Royal Group (concerts, spectacles et soirées).',
    problem:
      'Centraliser la présentation du groupe événementiel, annoncer les prochains rendez-vous et simplifier la réservation de tickets.',
    objective:
      'Créer une présence en ligne soignée qui reflète l’univers événementiel du groupe et permet de réserver rapidement un ticket via WhatsApp.',
    solution:
      'Réalisation d’un site vitrine moderne présentant l’identité de Royal Group, ses valeurs, ses événements et un parcours de réservation directe par message prérempli.',
    features: [
      'Présentation des activités : concerts, spectacles, soirées et grandes rencontres',
      'Mise en avant du prochain événement avec compte à rebours',
      'Système de réservation de ticket simplifié via WhatsApp',
      'Interface responsive pensée pour mobile et ordinateur',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://royalgroupe.vercel.app/',
    image: 'https://royalgroupe.vercel.app/assets/images/hero-concert-1920.webp',
    imageAlt: 'Aperçu de Royal Group, site web dédié aux événements et concerts',
  },
];

export const services = [
  {
    number: '01',
    title: 'Création de sites web et vitrines',
    description:
      'Conception de sites vitrines modernes, rapides et responsives pour présenter clairement votre activité, vos valeurs et vos offres.',
    deliverables: ['Design sur mesure', 'Responsive mobile', 'Base SEO soignée'],
  },
  {
    number: '02',
    title: 'Création de portfolios professionnels',
    description:
      'Mise en valeur de votre parcours, de vos projets et de votre identité professionnelle à travers une expérience claire et mémorable.',
    deliverables: ['Identité visuelle', 'Catalogue de projets', 'Prise de contact'],
  },
  {
    number: '03',
    title: 'Développement de solutions web personnalisées',
    description:
      'Développement d’interfaces et d’outils web pensés autour d’un besoin métier ou éducatif concret, avec un code propre et maintenable.',
    deliverables: ['Fonctionnalités dédiées', 'Expérience fluide', 'Architecture claire'],
  },
  {
    number: '04',
    title: 'Développement d’applications et de logiciels',
    description:
      'Conception et développement d’applications mobiles Android (Kotlin) ou d’outils logiciels adaptés à vos objectifs et à votre contexte.',
    deliverables: ['Applications Android', 'Outils utilitaires', 'Approche pragmatique'],
  },
  {
    number: '05',
    title: 'Accompagnement et conseils numériques',
    description:
      'Échanges et orientation pour clarifier votre idée, choisir les bons outils techniques et structurer les étapes de votre projet numérique.',
    deliverables: ['Cadrage d’idée', 'Choix techniques', 'Feuille de route'],
  },
];

export const contact = {
  email: 'gsamsonadjaho18@gmail.com',
  whatsappDisplay: '+229 01 55 74 10 70',
  whatsappUrl: 'https://wa.me/2290155741070',
  github: 'https://github.com/Adjaho-Samson',
  facebook: 'https://www.facebook.com/profile.php?id=61593514138547',
  facebookName: 'Samson Adjaho',
  location: 'Bénin',
  // Aucun endpoint backend n'est configuré par défaut : aucune soumission ne sera simulée.
  formEndpoint: '',
};
