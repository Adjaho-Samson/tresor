export const skills = [
  {
    name: 'HTML',
    category: 'Frontend & Web',
    label: 'Structure sémantique, accessibilité et balisage optimisé pour le référencement.',
    color: '#E34F26',
  },
  {
    name: 'CSS',
    category: 'Frontend & Web',
    label: 'Mise en page moderne, design responsive, grilles fluides et animations soignées.',
    color: '#1572B6',
  },
  {
    name: 'JavaScript',
    category: 'Frontend & Web',
    label: 'Interfaces interactives, logique applicative côté client et écosystème React.',
    color: '#D4A017',
  },
  {
    name: 'PHP',
    category: 'Backend & Données',
    label: 'Développement côté serveur, traitement de formulaires et logique métier web.',
    color: '#777BB4',
  },
  {
    name: 'MySQL',
    category: 'Backend & Données',
    label: 'Modélisation relationnelle, requêtes structurées et gestion de bases de données.',
    color: '#4479A1',
  },
  {
    name: 'MariaDB',
    category: 'Backend & Données',
    label: 'Stockage fiable, schémas relationnels et administration de données applicatives.',
    color: '#003545',
  },
  {
    name: 'Kotlin',
    category: 'Mobile',
    label: 'Développement d’applications Android natives fluides et fonctionnelles hors ligne.',
    color: '#7F52FF',
  },
  {
    name: 'Python',
    category: 'Logiciel & Scripts',
    label: 'Programmation logicielle, automatisation et résolution de problèmes algorithmiques.',
    color: '#3776AB',
  },
  {
    name: 'Git',
    category: 'Outils & Système',
    label: 'Gestion de versions, suivi des évolutions et collaboration sur le code source.',
    color: '#F05032',
  },
  {
    name: 'Linux',
    category: 'Outils & Système',
    label: 'Environnement de développement, ligne de commande et déploiement système.',
    color: '#2C2A29',
  },
];

export const projects = [
  {
    id: 'tchatzklassio',
    title: 'TchatzKlassio',
    category: 'Éducation',
    status: 'Déployé',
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
  },
  {
    id: 'tchatz-music',
    title: 'Tchatz Music',
    category: 'Application Mobile',
    status: 'Application Android native',
    statusType: 'open',
    featured: false,
    accent: '#4A2C40',
    surface: '#F5EEF3',
    domain: 'Android · Hors ligne',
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
  },
  {
    id: 'speedtype',
    title: 'SpeedType',
    category: 'Application Web',
    status: 'Déployé',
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
  },
  {
    id: 'classtrack',
    title: 'ClassTrack',
    category: 'Éducation',
    status: 'En développement',
    statusType: 'wip',
    featured: false,
    accent: '#1F4E5F',
    surface: '#EAF2F5',
    domain: 'Projet en cours',
    description:
      'Plateforme de gestion académique permettant le suivi des étudiants, des présences, des notes et de la scolarité.',
    problem:
      'Le suivi administratif et pédagogique (présences, notes, scolarité) reste souvent fragmenté sur des feuilles dispersées.',
    objective:
      'Centraliser le suivi des étudiants, des présences, des évaluations et de la scolarité dans une interface structurée.',
    solution:
      'Conception d’une application web dédiée à l’organisation académique, avec des modules dédiés aux présences, aux notes et au suivi de scolarité.',
    features: [
      'Gestion des fiches étudiants et des classes',
      'Suivi des présences et absences',
      'Enregistrement et consultation des notes',
      'Suivi de la scolarité',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    url: '',
  },
  {
    id: 'tchatzsafe',
    title: 'TchatzSafe',
    category: 'Sécurité',
    status: 'Déployé',
    statusType: 'live',
    featured: false,
    accent: '#2D4F3C',
    surface: '#ECF3EE',
    domain: 'tchatzsafe.vercel.app',
    description:
      'Application web orientée vers la sécurité numérique et la protection des données, avec génération et analyse de mots de passe.',
    problem:
      'Beaucoup d’utilisateurs emploient des mots de passe faibles ou réutilisés faute d’outil simple pour évaluer leur robustesse et en générer de plus sûrs.',
    objective:
      'Sensibiliser et fournir un outil pratique pour créer des mots de passe robustes et vérifier la solidité de ses accès.',
    solution:
      'Réalisation d’une interface claire permettant de générer des mots de passe personnalisés et d’analyser instantanément leur niveau de sécurité côté client.',
    features: [
      'Générateur de mots de passe personnalisable (longueur et types de caractères)',
      'Analyse instantanée de la robustesse d’un mot de passe',
      'Copie rapide en un clic',
      'Traitement local dans le navigateur sans envoi de données sensibles',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://tchatzsafe.vercel.app/',
  },
  {
    id: 'trinahook',
    title: 'TrinaHook',
    category: 'Site Vitrine',
    status: 'Déployé',
    statusType: 'live',
    featured: false,
    accent: '#7B1E2B',
    surface: '#F7ECEE',
    domain: 'trinahook.vercel.app',
    description:
      'Site vitrine conçu pour présenter une activité, valoriser son image de marque et faciliter la prise de contact en ligne.',
    problem:
      'Une activité professionnelle a besoin d’une présence web claire, crédible et structurée pour présenter ses offres et rassurer ses visiteurs.',
    objective:
      'Offrir une vitrine numérique soignée, responsive et orientée vers la présentation de l’activité et le contact direct.',
    solution:
      'Conception et intégration d’un site vitrine moderne avec une hiérarchie visuelle claire et une navigation fluide sur ordinateur comme sur mobile.',
    features: [
      'Présentation structurée de l’activité et des prestations',
      'Design responsive adapté aux mobiles, tablettes et ordinateurs',
      'Appels à l’action clairs pour la prise de contact',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://trinahook.vercel.app/',
  },
  {
    id: 'royal-group',
    title: 'Royal Group',
    category: 'Site Vitrine',
    status: 'Déployé',
    statusType: 'live',
    featured: false,
    accent: '#5C4B28',
    surface: '#F6F2EA',
    domain: 'royal-group.vercel.app',
    description:
      'Site vitrine professionnel dédié à la présentation institutionnelle de Royal Group et de ses domaines d’intervention.',
    problem:
      'Disposer d’une vitrine institutionnelle fiable permettant aux partenaires et clients de découvrir l’entreprise et de la contacter facilement.',
    objective:
      'Mettre en place une interface sobre, professionnelle et accessible sur tous les supports.',
    solution:
      'Développement d’un site vitrine structuré mettant en avant l’identité de l’entreprise, ses services et ses coordonnées.',
    features: [
      'Présentation institutionnelle claire et hiérarchisée',
      'Mise en valeur des pôles d’activité',
      'Interface responsive et chargement rapide',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://royal-group.vercel.app/',
  },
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
    title: 'Sites vitrines',
    need: 'Vous souhaitez présenter votre entreprise, vos services ou votre activité de manière claire et convaincante.',
    solution:
      'Réalisation de sites vitrines structurés pour mettre en valeur votre offre, rassurer vos prospects et faciliter la prise de contact.',
    value: 'Vos visiteurs comprennent immédiatement ce que vous proposez et savent comment vous joindre.',
    cta: 'Créer mon site vitrine',
  },
  {
    id: 'portfolios',
    title: 'Portfolios professionnels',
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
    title: 'Accompagnement et conseils sur les projets numériques',
    need: 'Vous avez une idée de projet numérique mais vous hésitez sur les choix techniques, la structure ou les priorités.',
    solution:
      'Échange structuré pour clarifier vos objectifs, définir les fonctionnalités essentielles et choisir une approche technique réaliste.',
    value: 'Vous avancez avec une vision claire, en évitant les choix techniques inadaptés ou coûteux.',
    cta: 'Demander un accompagnement',
  },
];

export const contact = {
  email: 'gsamsonadjaho18@gmail.com',
  whatsapp: 'https://wa.me/2290155741070',
  facebook: 'https://www.facebook.com/profile.php?id=61593514138547',
  github: 'https://github.com/Adjaho-Samson',
  location: 'Porto-Novo, Bénin',
};
