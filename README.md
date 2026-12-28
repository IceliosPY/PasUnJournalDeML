# Pas un journal de ML

Site de lecture pour des textes politiques et sociologiques.

## Développement

Avec Node.js 22.23.4 ou une version ultérieure, installez les dépendances depuis la racine du dépôt.

```sh
npm ci
npm run dev
```

`npm run dev -- status` affiche l’état du serveur de développement. `npm run dev -- stop` l’arrête.

`npm run check` vérifie le projet. `npm run build` génère le site statique dans `dist/`.

## Ajouter un texte

Créez un fichier Markdown dans `src/content/textes/`. Son nom, par exemple `mon-texte.md`, détermine l’adresse de lecture `/textes/mon-texte/`.

```markdown
---
titre: "Titre du texte"
date: 2026-01-15
categorie: "Sociologie"
resume: "Quelques phrases pour présenter le texte."
---

Écrivez le texte ici, avec les titres, les citations et les liens en Markdown.
```

Les catégories disponibles sont `Politique` et `Sociologie`. La date est facultative. L’accueil présente les textes datés du plus récent au plus ancien, suivis des textes sans date. Reconstruisez le site après avoir ajouté ou modifié un fichier.

## Publication

GitHub Pages utilise la source **GitHub Actions** dans les paramètres du dépôt. Le déploiement se lance après chaque envoi sur `main` et compile le site avec l’adresse fournie par GitHub Pages.
