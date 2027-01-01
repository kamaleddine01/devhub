// Contenu de la matière « HTML / CSS / Bootstrap ».
export default [
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'debutant', minutes: 12, date: '2026-09-30',
    title: 'Le squelette d’une page HTML',
    description: 'DOCTYPE, html, head, body : le rôle de chaque balise.',
    content: [
      { code: '<!DOCTYPE html>\n<html lang="fr">\n  <head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Ma première page</title>\n  </head>\n  <body>\n    <h1>Bienvenue</h1>\n    <p>Ceci est mon premier paragraphe.</p>\n  </body>\n</html>', lang: 'html' },
      { list: ['<!DOCTYPE html> indique au navigateur la version HTML5', '<head> contient les informations sur la page (non affichées)', '<body> contient tout ce qui est visible', 'lang="fr" aide les lecteurs d’écran et le référencement'] },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch2', level: 'intermediaire', minutes: 20, date: '2026-10-16',
    title: 'Construire un formulaire accessible',
    description: 'label, input, types HTML5 et validation native.',
    content: [
      { code: '<form>\n  <label for="email">E-mail</label>\n  <input id="email" type="email" required>\n\n  <label for="filiere">Filière</label>\n  <select id="filiere">\n    <option>Développement Digital</option>\n    <option>Infrastructure Digitale</option>\n  </select>\n\n  <button type="submit">S’inscrire</button>\n</form>', lang: 'html' },
      { list: ['Chaque champ a un <label> relié par for / id', 'type="email", "number", "date" apportent une validation gratuite', 'required empêche l’envoi d’un champ vide'] },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch2', level: 'debutant', minutes: 30, date: '2026-10-10', title: 'Listes et tableaux HTML', description: 'ul, ol, table, thead, colspan et rowspan.', file: null },
  {
    category: 'cours', kind: 'resume', chapter: 'ch3', level: 'debutant', minutes: 5, date: '2026-10-25',
    title: 'Fiche résumé : balises sémantiques',
    description: 'header, nav, main, section, article, aside, footer.',
    content: [
      { list: ['<header> : en-tête de page ou de section', '<nav> : bloc de navigation principal', '<main> : contenu principal, une seule fois par page', '<section> : regroupement thématique avec un titre', '<article> : contenu autonome (post, fiche produit)', '<aside> : contenu annexe', '<footer> : pied de page'] },
      { note: 'Une page sémantique est mieux comprise par les moteurs de recherche et par les lecteurs d’écran.' },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch4', level: 'debutant', minutes: 15, date: '2026-10-06',
    title: 'Le modèle de boîte',
    description: 'content, padding, border, margin et box-sizing.',
    content: [
      { p: 'Chaque élément HTML est une boîte composée de quatre couches, de l’intérieur vers l’extérieur : contenu, padding, bordure, marge.' },
      { code: '.carte {\n  width: 300px;\n  padding: 20px;\n  border: 2px solid #2f4bdb;\n  margin: 16px auto;\n  box-sizing: border-box; /* la largeur inclut padding et bordure */\n}', lang: 'css' },
      { note: 'Sans box-sizing: border-box, cette carte mesurerait 344px de large (300 + 2×20 + 2×2).' },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch4', level: 'debutant', minutes: 35, date: '2026-10-03', title: 'Sélecteurs, spécificité et cascade', description: 'Comprendre quelle règle CSS s’applique, et pourquoi.', file: null },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch5', level: 'intermediaire', minutes: 20, date: '2026-10-18',
    title: 'Flexbox en 10 minutes',
    description: 'Aligner et répartir des éléments sur un axe.',
    content: [
      { code: '.barre {\n  display: flex;\n  justify-content: space-between; /* axe principal */\n  align-items: center;            /* axe secondaire */\n  gap: 12px;\n  flex-wrap: wrap;\n}', lang: 'css' },
      { list: ['justify-content : flex-start, center, space-between, space-around', 'align-items : stretch, center, flex-start, flex-end', 'flex: 1 sur un enfant → il prend l’espace restant', 'flex-direction: column → l’axe principal devient vertical'] },
    ],
  },
  {
    category: 'cours', kind: 'exemple', chapter: 'ch5', level: 'intermediaire', minutes: 8, date: '2026-11-01',
    title: 'Grille de cartes responsive sans media query',
    description: 'repeat(auto-fill, minmax()) expliqué.',
    content: [
      { code: '.grille {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 16px;\n}', lang: 'css' },
      { p: 'Le navigateur place autant de colonnes de 220px minimum que possible, puis les étire pour remplir la ligne. Sur mobile, on obtient automatiquement une seule colonne.' },
    ],
  },
  {
    category: 'cours', kind: 'resume', chapter: 'ch6', level: 'intermediaire', minutes: 6, date: '2026-11-10',
    title: 'Fiche résumé : responsive design',
    description: 'Mobile first, unités relatives et points de rupture.',
    content: [
      { code: '/* Mobile first : styles de base pour petits écrans */\n.colonnes { display: grid; gap: 16px; }\n\n/* Tablette et plus */\n@media (min-width: 768px) {\n  .colonnes { grid-template-columns: 1fr 1fr; }\n}', lang: 'css' },
      { list: ['Toujours la balise meta viewport dans le HTML', 'Préférer rem, %, fr, vw aux pixels fixes', 'Tester à 360px, 768px et 1280px'] },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch7', level: 'intermediaire', minutes: 18, date: '2026-11-24',
    title: 'Bootstrap : la grille en 12 colonnes',
    description: 'Inclure Bootstrap, container, row, col et points de rupture.',
    content: [
      { p: 'Bootstrap découpe chaque ligne en 12 colonnes. On indique combien de colonnes occupe un bloc, et à partir de quelle taille d’écran.' },
      { code: '<div class="container">\n  <div class="row g-3">\n    <div class="col-12 col-md-6 col-lg-4">Carte 1</div>\n    <div class="col-12 col-md-6 col-lg-4">Carte 2</div>\n    <div class="col-12 col-md-12 col-lg-4">Carte 3</div>\n  </div>\n</div>', lang: 'html' },
      { list: ['col-12 : pleine largeur sur mobile', 'col-md-6 : moitié de la largeur dès 768px', 'col-lg-4 : un tiers dès 992px', 'g-3 : espacement entre les colonnes'] },
      { def: ['Point de rupture', 'Largeur d’écran à partir de laquelle une règle change : sm, md, lg, xl, xxl.'] },
    ],
  },
  { category: 'cours', kind: 'prof', chapter: 'ch7', level: 'intermediaire', minutes: 40, date: '2026-11-25', title: 'TP — intégration d’une maquette avec Bootstrap', description: 'Maquette et consignes du formateur.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch1', level: 'debutant', minutes: 15,
    title: 'Carte de visite HTML',
    description: 'Créer une page avec votre nom en titre, une photo (avec alt), une courte description et une liste de 3 compétences.',
    hints: ['h1, img, p, ul/li suffisent.'],
    solution: { lang: 'html', code: '<h1>Sara El Amrani</h1>\n<img src="photo.jpg" alt="Portrait de Sara" width="120">\n<p>Stagiaire en Développement Digital, passionnée par le web.</p>\n<ul>\n  <li>HTML & CSS</li>\n  <li>Python</li>\n  <li>Travail en équipe</li>\n</ul>', explain: 'L’attribut alt décrit l’image pour les lecteurs d’écran et s’affiche si l’image ne charge pas.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch2', level: 'intermediaire', minutes: 20,
    title: 'Formulaire d’inscription',
    description: 'Créer un formulaire : nom, e-mail, date de naissance, sexe (boutons radio), acceptation du règlement (case à cocher). Tous les champs sont obligatoires.',
    hints: ['Chaque input doit avoir un label.', 'Les boutons radio d’un même groupe partagent le même name.'],
    solution: { lang: 'html', code: '<form>\n  <label for="nom">Nom</label>\n  <input id="nom" required>\n\n  <label for="mail">E-mail</label>\n  <input id="mail" type="email" required>\n\n  <label for="naiss">Date de naissance</label>\n  <input id="naiss" type="date" required>\n\n  <fieldset>\n    <legend>Sexe</legend>\n    <label><input type="radio" name="sexe" value="F" required> Femme</label>\n    <label><input type="radio" name="sexe" value="H"> Homme</label>\n  </fieldset>\n\n  <label><input type="checkbox" required> J’accepte le règlement</label>\n  <button>Valider</button>\n</form>', explain: 'fieldset/legend regroupe les boutons radio de façon accessible ; required sur un seul radio suffit pour le groupe.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch4', level: 'debutant', minutes: 15,
    title: 'Centrer une carte',
    description: 'Centrer horizontalement et verticalement une carte de 300px dans toute la hauteur de l’écran.',
    hints: ['display: grid; place-items: center; sur le parent.', 'Le parent doit faire 100vh de haut.'],
    solution: { lang: 'css', code: 'body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}\n.carte { width: 300px; }', explain: 'place-items: center centre sur les deux axes à la fois.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch5', level: 'intermediaire', minutes: 25,
    title: 'Barre de navigation Flexbox',
    description: 'Logo à gauche, liens au centre, bouton « Connexion » à droite. Sous 600px, les liens passent sous le logo.',
    hints: ['justify-content: space-between', 'flex-wrap et une media query.'],
  },
  {
    category: 'exercices', type: 'tp', chapter: 'ch7', level: 'avance', minutes: 120,
    title: 'TP : page de tarifs avec Bootstrap',
    description: 'Intégrer une page de tarifs à 3 colonnes (Gratuit, Pro, Équipe) avec la grille Bootstrap, l’offre du milieu mise en avant, responsive jusqu’à 360px.',
    hints: ['Utilisez les composants card de Bootstrap.', 'row-cols-1 row-cols-md-3 pour la grille.'],
  },

  { category: 'examens', kind: 'blanc', title: 'Examen blanc interactif — HTML & CSS', description: '10 questions sur la structure, la sémantique, les sélecteurs et la mise en page.', year: 2026, duration: 15, points: 20, quiz: { count: 10 } },
  { category: 'examens', kind: 'efm', title: 'EFM Intégration HTML / CSS', description: 'Intégration d’une maquette fournie, responsive.', year: 2025, session: 'Session de juin', duration: 180, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'regional', title: 'EFM régional — Développement front-end', description: 'Intégration responsive avec Bootstrap.', year: 2025, session: 'Session normale', duration: 240, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'efm', title: 'EFM HTML / CSS', description: 'Questions de cours et intégration.', year: 2024, session: 'Session de juin', duration: 180, points: 40, file: null, correction: null },
];
