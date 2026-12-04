# TchatzDev — portfolio

Portfolio React/Vite responsive de Samson Adjaho. La direction artistique reprend de la référence l’approche « étude de cas » des projets (catégories, recherche, fiches détaillées, technologies et état), sans reprendre son contenu ni son identité visuelle. L’univers créé ici est éditorial, chaleureux et texturé, autour de la palette graphite, crème, brun et taupe.

## Démarrer

```bash
npm install
npm run dev
```

`npm run build` génère le site statique dans `dist/`.

## Données à configurer

Tout le contenu éditorial évolutif est centralisé dans `src/data/portfolio.js` :

- `projects`: objets avec `id`, `title`, `category`, `image`, `description`, `problem`, `objective`, `features`, `technologies`, `status`, `url` (aucun projet fictif fourni).
- `posts`: publications Facebook vérifiées (`text`, `image`, `imageAlt`, `url`, `date`). Le profil personnel Facebook est explicitement indiqué comme tel.
- `skills`: les cinq technologies sont affichées sans niveaux arbitraires. Renseigner `level` (0–100) pour afficher une valeur et un indicateur animé.
- `contact`: ajouter uniquement les coordonnées réelles et `formEndpoint` pour activer l’envoi du formulaire. Sans endpoint, le formulaire valide les champs puis informe clairement qu’aucune donnée n’a été envoyée ou enregistrée.

La photo fournie est stockée dans `public/samson-adjaho.jpeg`.

## Mise en ligne / SEO

Les titres, descriptions, Open Graph, Twitter Cards, Schema.org, `robots.txt`, `sitemap.xml` et favicon sont prévus. Le domaine `tchatzdev.com` dans les balises canoniques, données structurées et sitemap est une valeur de configuration à vérifier et remplacer par le domaine effectivement utilisé avant publication. Soumettre ensuite le sitemap dans Google Search Console. Aucun positionnement de recherche n’est garanti.
