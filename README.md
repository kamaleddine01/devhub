# DEVHUB — Ressources Développement Digital

Centre de ressources pour les stagiaires en Développement Digital : 14 matières réparties
en 3 catégories, chacune organisée en trois sections identiques
(Cours & Documentations · Applications & Exercices · Examens & EFM).

## Démarrer

```bash
npm install
npm run dev      # serveur de développement
npm run build          # site Vercel : dossier dist/ (pages pré-générées, sitemap, 404…)
npm run build:single   # aperçu : un seul fichier dist-single/index.html
```

## Activer le formulaire de contact (Formspree)

Le formulaire envoie les messages à votre adresse e-mail via [Formspree](https://formspree.io).
Tant qu'il n'est pas configuré, il vérifie les champs mais affiche clairement que l'envoi n'est pas actif :
il n'affiche jamais de faux message de réussite.

1. Créez un compte gratuit sur https://formspree.io avec **l'adresse e-mail qui doit recevoir les messages**, puis confirmez-la.
2. Créez un nouveau formulaire (« + New Form ») et copiez son adresse, de la forme `https://formspree.io/f/abcdwxyz`.
3. À la racine du projet, copiez `.env.example` en `.env.local` et collez l'adresse :
   `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz`
4. Relancez `npm run dev` ou `npm run build`. Sur Vercel, ajoutez la même variable dans les réglages du projet.
5. Envoyez un message de test depuis le site déployé : le premier envoi peut demander une confirmation dans Formspree.

Notes : l'identifiant d'un formulaire Formspree n'est pas un secret (il est visible dans toute page qui l'utilise),
mais il reste hors du code grâce à la variable d'environnement. `.env.local` est ignoré par Git.
Si Formspree renvoie une erreur liée au reCAPTCHA, vérifiez les réglages de protection anti-spam du formulaire.
Le champ caché `_gotcha` sert de piège anti-robots.

## Architecture

```
src/
├── App.jsx                     # navigation, pied de page, routage, recherche (Ctrl K)
├── data/
│   ├── subjects.js             # 3 catégories + 14 matières (chapitres, définitions, couleurs, icônes)
│   ├── content/<matière>.js    # TOUTES les ressources d'une matière (cours, exercices, examens)
│   ├── resources.js            # agrège les fichiers de content/, génère les identifiants
│   ├── resourceTypes.js        # sections, types de ressources, niveaux, types d'examens
│   ├── quizzes.js              # banques de questions des examens blancs
│   └── tools.js                # modèles de l'éditeur en ligne
├── lib/                        # routeur, recherche, envoi du formulaire, dates
├── components/
│   ├── layout/                 # Navbar (méga-menu), Footer, SearchDialog, Breadcrumbs
│   ├── home/                   # HeroArt, CategoryBlock, SubjectCard
│   ├── subject/                # sections Cours / Exercices / Examens (template commun)
│   ├── contact/                # ContactForm
│   ├── quiz/, tools/, ui/
├── pages/                      # Home, Subjects, Subject (template unique), Doc, About, Contact, Quiz, Editor
└── styles/                     # tokens.css, base.css, components.css, pages.css
```

## Ajouter une ressource

Dans `src/data/content/<matière>.js`, ajoutez un objet :

```js
{ category: 'cours', kind: 'pdf', chapter: 'ch3', level: 'debutant', minutes: 30, date: '2026-12-01',
  title: 'Cours complet : les boucles', description: 'Support PDF du formateur.',
  file: { url: '/docs/algo/boucles.pdf', pages: 12 } }
```

- `category` : `cours` | `exercices` | `examens`
- `file: null` (ou absent) → la ressource s'affiche « À venir ». Avec une URL réelle → bouton « Ouvrir le document ».
- Examens : `kind` (`efm`, `regional`, `ancien`, `blanc`), `year`, `session`, `file`, `correction`.
- Exercices : `type` (`application`, `tp`, `probleme`), `level`, `hints`, `solution` (facultatif).

Ajouter une matière : un objet dans `subjects.js` + un fichier dans `content/` déclaré dans `resources.js`.
La page, le menu, la recherche et l'accueil se mettent à jour automatiquement.

## Documents du Drive (option A)

Les documents réels (PDF, Word, photos d’examens) sont listés dans `src/data/drive.js`, **généré** par `scripts/build_drive.py` à partir de l’inventaire du Drive (`chemin ⇥ id ⇥ type ⇥ taille`). Pour ajouter un document : complétez la liste `SPEC` du script puis relancez :

```bash
python3 scripts/build_drive.py inventaire.tsv src/data/drive.js
```

Dès qu’une matière possède de vrais documents dans une section, les emplacements fictifs « à venir » de cette section disparaissent automatiquement. Les documents sans chapitre sont rangés dans « Supports complets du module ».

> Les liens pointent vers Google Drive : le dossier doit être partagé en « Tous les utilisateurs disposant du lien — Lecteur », sinon les visiteurs verront une demande d’accès.

## Séries retranscrites (option B)

Les séries des formateurs lisibles directement sur le site sont dans `src/data/series/` (une série = `items: [{ title, text, solution? }]`, avec des blocs ```` ```lang ```` dans le texte). Une série retranscrite masque automatiquement le document Drive correspondant dans la liste « documents originaux », tout en gardant un lien « Document d’origine ».

## Crédits « Proposé par … »

Quand un stagiaire envoie un document par le formulaire (champ « Nom à afficher »), ajoutez son nom :
- document du Drive : dans `CREDITS` de `scripts/build_drive.py` (chemin du fichier → nom), puis relancez le script ;
- contenu rédigé ou série : ajoutez `credit: 'Prénom N. — Groupe 103'` à la ressource.

## Identifiants des ressources

Les adresses (`/doc/python-c3`) et la progression des stagiaires reposent sur les identifiants :
ajoutez toujours les nouveaux cours / exercices / séries **à la fin** de leur fichier pour ne pas décaler les autres.
Les documents du Drive ont un identifiant tiré de l’identifiant du fichier, indépendant de l’ordre.

## Déploiement Vercel

Le projet est prêt pour Vercel : `vercel.json` indique la commande (`npm run build`), le dossier publié (`dist/`),
les redirections des anciennes adresses `/python` et la mise en cache des fichiers.

1. Mettez ce dossier dans un dépôt GitHub (sans `node_modules`, `dist`, `.env.local` : le `.gitignore` s’en charge).
2. Sur vercel.com : **Add New… → Project**, importez le dépôt. Laissez les réglages proposés.
3. Dans **Environment Variables**, ajoutez `VITE_FORMSPREE_ENDPOINT` avec l’adresse de votre formulaire Formspree.
4. **Deploy**. Ensuite, chaque `git push` redéploie le site automatiquement.

L’adresse du site est écrite dans `.env.site` (`VITE_SITE_URL`) : elle sert au sitemap, à robots.txt et aux aperçus de liens.
Changez-la si votre projet Vercel a une autre adresse. `npm run build:single` produit l’aperçu en un seul fichier.
