// Données éditoriales : remplacez les tableaux vides par des contenus vérifiés.
// Compétences : ajoutez level (0–100) uniquement lorsque vous souhaitez publier une auto-évaluation.
export const skills = [
  { name: 'HTML', label: 'Structure & accessibilité', level: null },
  { name: 'CSS', label: 'Interfaces & responsive design', level: null },
  { name: 'JavaScript', label: 'Interactions & logique web', level: null },
  { name: 'Kotlin', label: 'Développement logiciel', level: null },
  { name: 'Python', label: 'Programmation & exploration', level: null },
];

// Exemple de schéma pour ajouter une réalisation :
// { id, title, category, image, description, problem, objective, features: [], technologies: [], status, url }
export const projects = [];

// Ajoutez ici des publications réelles (text, image, url, date) lorsque disponibles.
export const posts = [];

export const contact = {
  email: '',
  whatsapp: '',
  github: '',
  linkedin: '',
  facebook: 'https://www.facebook.com/profile.php?id=61593514138547',
  // Sans endpoint configuré, le formulaire ne transmet ni ne stocke aucune donnée.
  formEndpoint: '',
};
