// ─────────────────────────────────────────────────────────────
// Catalogue des matières, organisé en trois catégories.
// Ajouter une matière : un objet ici + un fichier dans data/content/.
// La page de la matière, le menu, la recherche et l'accueil se
// mettent à jour automatiquement (template unique : pages/Subject.jsx).
// ─────────────────────────────────────────────────────────────

export const CATEGORIES = [
  {
    id: 'principales',
    number: 1,
    title: 'Matières principales',
    subtitle: 'du Développement Digital',
    description: 'Le cœur technique de la filière : algorithmique, programmation, web et bases de données.',
    color: '#2f4bdb',
    icon: 'Code2',
  },
  {
    id: 'secondaires',
    number: 2,
    title: 'Matières secondaires',
    subtitle: 'du Développement Digital',
    description: 'Les compétences complémentaires indispensables à tout développeur : sécurité, culture numérique et connaissance du métier.',
    color: '#0e9384',
    icon: 'ShieldCheck',
  },
  {
    id: 'generales',
    number: 3,
    title: 'Matières générales',
    subtitle: 'Langues et compétences transversales',
    description: 'Communiquer, travailler en équipe et entreprendre : les matières qui complètent le profil.',
    color: '#d9731a',
    icon: 'Languages',
  },
];

export const SUBJECTS = [
  /* ───────── Catégorie 1 — Matières principales ───────── */
  {
    slug: 'algorithmique', module: 'M102', category: 'principales', name: 'Algorithmique & Python', short: 'Algo', icon: 'Binary', color: '#6d4cdb',
    tagline: 'M102 — Acquérir les bases de l’algorithmique',
    description: 'Le module M102 en entier : raisonner en pseudo-code (variables, conditions, boucles, tableaux, fonctions), puis traduire ses algorithmes en Python.',
    // Une seule matière, deux sources de contenu : les identifiants des ressources Python (python-c3…) restent inchangés.
    sources: [{ key: 'algorithmique' }, { key: 'python', chapterPrefix: 'py' }],
    chapters: [
      { id: 'ch1', title: 'Introduction à l’algorithmique', part: 'Algorithmique' },
      { id: 'ch2', title: 'Variables et types de données', part: 'Algorithmique' },
      { id: 'ch3', title: 'Conditions', part: 'Algorithmique' },
      { id: 'ch4', title: 'Boucles', part: 'Algorithmique' },
      { id: 'ch5', title: 'Tableaux', part: 'Algorithmique' },
      { id: 'ch6', title: 'Chaînes de caractères', part: 'Algorithmique' },
      { id: 'ch7', title: 'Fonctions et procédures', part: 'Algorithmique' },
      { id: 'py1', title: 'Python : introduction et syntaxe', part: 'Python' },
      { id: 'py2', title: 'Python : conditions et boucles', part: 'Python' },
      { id: 'py3', title: 'Python : chaînes de caractères', part: 'Python' },
      { id: 'py4', title: 'Python : listes, tuples et dictionnaires', part: 'Python' },
      { id: 'py5', title: 'Python : fonctions et modules', part: 'Python' },
      { id: 'py6', title: 'Python : fichiers et exceptions', part: 'Python' },
    ],
    definitions: [
      ['Algorithme', 'Suite finie et ordonnée d’instructions permettant de résoudre un problème.'],
      ['Variable', 'Emplacement mémoire nommé dont la valeur peut changer pendant l’exécution.'],
      ['Constante', 'Valeur nommée qui ne change pas pendant l’exécution.'],
      ['Affectation', 'Opération (←) qui range une valeur dans une variable.'],
      ['Boucle', 'Structure qui répète un bloc d’instructions.'],
      ['Tableau', 'Ensemble d’éléments de même type, accessibles par un indice.'],
      ['Interpréteur', 'Programme qui exécute le code Python ligne par ligne.'],
      ['Liste', 'Collection ordonnée et modifiable : [1, 2, 3].'],
      ['Dictionnaire', 'Collection de paires clé → valeur : {"nom": "Sara"}.'],
      ['Indentation', 'Décalage du code qui délimite les blocs en Python.'],
      ['Exception', 'Erreur détectée à l’exécution, que l’on peut gérer avec try/except.'],
    ],
  },

  {
    slug: 'poo', module: 'M103', category: 'principales', name: 'Programmation Orientée Objet', short: 'POO', icon: 'Boxes', color: '#c2418f',
    tagline: 'Modéliser le monde en objets',
    description: 'Classes, objets, encapsulation, héritage et polymorphisme, illustrés en Python avec des cas concrets.',
    chapters: [
      { id: 'ch1', title: 'Classes et objets' },
      { id: 'ch2', title: 'Encapsulation' },
      { id: 'ch3', title: 'Héritage' },
      { id: 'ch4', title: 'Polymorphisme et abstraction' },
    ],
    definitions: [
      ['Classe', 'Modèle qui décrit les attributs et méthodes d’un type d’objet.'],
      ['Objet', 'Instance concrète d’une classe.'],
      ['Encapsulation', 'Protection de l’état interne d’un objet derrière des méthodes.'],
      ['Héritage', 'Mécanisme par lequel une classe fille reprend une classe mère.'],
      ['Polymorphisme', 'Une même méthode qui se comporte différemment selon l’objet.'],
    ],
  },
  {
    slug: 'html-css', module: 'M104', category: 'principales', name: 'HTML / CSS / Bootstrap', short: 'HTML/CSS', icon: 'Layout', color: '#e2541d',
    tagline: 'Structurer et mettre en forme le web',
    description: 'Balises et sémantique HTML, mise en forme CSS, Flexbox, Grid, responsive design et framework Bootstrap.',
    chapters: [
      { id: 'ch1', title: 'Structure d’une page HTML' },
      { id: 'ch2', title: 'Tableaux et formulaires' },
      { id: 'ch3', title: 'HTML sémantique et accessibilité' },
      { id: 'ch4', title: 'Sélecteurs et modèle de boîte' },
      { id: 'ch5', title: 'Flexbox et Grid' },
      { id: 'ch6', title: 'Responsive design' },
      { id: 'ch7', title: 'Bootstrap' },
    ],
    definitions: [
      ['Balise', 'Élément HTML entouré de chevrons, comme <p> ou <h1>.'],
      ['Sélecteur', 'Partie d’une règle CSS qui désigne les éléments à styliser.'],
      ['Modèle de boîte', 'Contenu, padding, bordure et marge de chaque élément.'],
      ['Media query', 'Règle CSS appliquée selon la taille de l’écran.'],
      ['Bootstrap', 'Framework CSS proposant une grille et des composants prêts à l’emploi.'],
    ],
  },
  {
    slug: 'php', module: 'M107', category: 'principales', name: 'PHP', short: 'PHP', icon: 'Server', color: '#5b5fc7',
    tagline: 'Le développement web côté serveur',
    description: 'Syntaxe PHP, formulaires, superglobales, sessions et connexion à une base MySQL avec PDO.',
    chapters: [
      { id: 'ch1', title: 'Introduction et syntaxe' },
      { id: 'ch2', title: 'Tableaux et fonctions' },
      { id: 'ch3', title: 'Formulaires et superglobales' },
      { id: 'ch4', title: 'Sessions et cookies' },
      { id: 'ch5', title: 'PHP et MySQL (PDO)' },
    ],
    definitions: [
      ['Serveur web', 'Logiciel (Apache, Nginx) qui exécute PHP et renvoie du HTML au navigateur.'],
      ['Superglobale', 'Tableau disponible partout : $_GET, $_POST, $_SESSION…'],
      ['Session', 'Mécanisme qui conserve des données d’un visiteur entre les pages.'],
      ['PDO', 'Interface PHP d’accès aux bases de données, avec requêtes préparées.'],
    ],
  },
  {
    slug: 'bases-de-donnees', module: 'M106', category: 'principales', name: 'Bases de données', short: 'BD', icon: 'Database', color: '#0f8a5f',
    tagline: 'Modéliser et interroger les données',
    description: 'Modélisation MCD/MLD, création de tables, requêtes SQL, jointures, regroupements et mises à jour.',
    chapters: [
      { id: 'ch1', title: 'Modélisation (MCD / MLD)' },
      { id: 'ch2', title: 'Création de tables (SQL DDL)' },
      { id: 'ch3', title: 'Requêtes SELECT' },
      { id: 'ch4', title: 'Jointures' },
      { id: 'ch5', title: 'Regroupements et sous-requêtes' },
      { id: 'ch6', title: 'Mise à jour des données' },
    ],
    definitions: [
      ['Table', 'Ensemble de lignes (enregistrements) partageant les mêmes colonnes.'],
      ['Clé primaire', 'Colonne qui identifie chaque ligne de façon unique.'],
      ['Clé étrangère', 'Colonne qui référence la clé primaire d’une autre table.'],
      ['Jointure', 'Combinaison de lignes de plusieurs tables liées.'],
      ['MCD', 'Modèle conceptuel de données : entités, associations, cardinalités.'],
    ],
  },
  {
    slug: 'javascript', module: 'M105', category: 'principales', name: 'JavaScript', short: 'JS', icon: 'Braces', color: '#c79a00',
    tagline: 'Rendre les pages interactives',
    description: 'Variables, fonctions, tableaux, objets, manipulation du DOM, événements et requêtes asynchrones.',
    chapters: [
      { id: 'ch1', title: 'Bases du langage' },
      { id: 'ch2', title: 'Fonctions' },
      { id: 'ch3', title: 'Tableaux et objets' },
      { id: 'ch4', title: 'Le DOM' },
      { id: 'ch5', title: 'Événements' },
      { id: 'ch6', title: 'Asynchrone et fetch' },
    ],
    definitions: [
      ['DOM', 'Représentation de la page HTML sous forme d’arbre d’objets manipulables.'],
      ['Événement', 'Action détectée par le navigateur : clic, saisie, envoi de formulaire…'],
      ['Fonction fléchée', 'Syntaxe courte : (x) => x * 2.'],
      ['Promesse', 'Objet représentant un résultat qui arrivera plus tard.'],
    ],
  },

  /* ───────── Catégorie 2 — Matières secondaires ───────── */
  {
    slug: 'securite-informatique', module: 'M108', category: 'secondaires', name: 'Sécurité informatique', short: 'Sécu', icon: 'ShieldCheck', color: '#0e9384',
    tagline: 'Protéger les systèmes et les données',
    description: 'Principes de la sécurité, menaces courantes, authentification et failles web les plus fréquentes.',
    chapters: [
      { id: 'ch1', title: 'Principes de la sécurité' },
      { id: 'ch2', title: 'Menaces et attaques' },
      { id: 'ch3', title: 'Mots de passe et authentification' },
      { id: 'ch4', title: 'Sécurité des applications web' },
    ],
    definitions: [
      ['Confidentialité', 'Seules les personnes autorisées accèdent à l’information.'],
      ['Intégrité', 'L’information n’est pas modifiée sans autorisation.'],
      ['Disponibilité', 'L’information est accessible quand on en a besoin.'],
      ['Hameçonnage', 'Usurpation d’identité pour voler des informations (phishing).'],
      ['XSS', 'Injection de script malveillant dans une page web.'],
    ],
  },
  {
    slug: 'culture-numerique', category: 'secondaires', name: 'Culture numérique', short: 'Num', icon: 'Cpu', color: '#0b8fb3',
    tagline: 'Comprendre l’environnement numérique',
    description: 'Matériel, systèmes, réseaux, outils collaboratifs et usages responsables du numérique.',
    chapters: [
      { id: 'ch1', title: 'Matériel et systèmes' },
      { id: 'ch2', title: 'Réseaux et Internet' },
      { id: 'ch3', title: 'Outils bureautiques et collaboratifs' },
      { id: 'ch4', title: 'Données et usages responsables' },
    ],
    definitions: [
      ['Système d’exploitation', 'Logiciel qui gère le matériel et les programmes (Windows, Linux…).'],
      ['Adresse IP', 'Identifiant d’un appareil sur un réseau.'],
      ['DNS', 'Annuaire qui traduit un nom de domaine en adresse IP.'],
      ['Cloud', 'Stockage et services accessibles à distance via Internet.'],
    ],
  },
  {
    slug: 'metier-formation', module: 'M101', category: 'secondaires', name: 'Métier et formation', short: 'Mét', icon: 'Briefcase', color: '#4f46e5',
    tagline: 'Se situer dans le métier et dans la formation',
    description: 'Le métier de développeur digital, l’organisation de l’OFPPT, les modes de formation, l’évaluation et le vocabulaire à connaître.',
    chapters: [
      { id: 'ch1', title: 'L’OFPPT et son organisation' },
      { id: 'ch2', title: 'Le métier de développeur digital' },
      { id: 'ch3', title: 'Modes et types de formation' },
      { id: 'ch4', title: 'Évaluation, droits et obligations' },
    ],
    definitions: [
      ['OFPPT', 'Office de la Formation Professionnelle et de la Promotion du Travail.'],
      ['ISTA', 'Institut Spécialisé de Technologie Appliquée.'],
      ['EFP', 'Établissement de Formation Professionnelle.'],
      ['NTIC', 'Nouvelles Technologies de l’Information et de la Communication.'],
      ['CC', 'Contrôle continu : évaluation pendant le module.'],
      ['EFM', 'Évaluation (examen) de fin de module.'],
      ['EFF', 'Examen de fin de formation.'],
      ['CGCP', 'Conseil de Gestion et de Coordination Pédagogique.'],
    ],
  },

  /* ───────── Catégorie 3 — Matières générales ───────── */
  {
    slug: 'francais', category: 'generales', name: 'Français', short: 'FR', icon: 'PenLine', color: '#d1453b',
    tagline: 'Communication écrite et orale',
    description: 'Écrits professionnels, comptes rendus, synthèse et prise de parole en contexte professionnel.',
    chapters: [
      { id: 'ch1', title: 'Écrit professionnel' },
      { id: 'ch2', title: 'Compte rendu et synthèse' },
      { id: 'ch3', title: 'Prise de parole' },
    ],
    definitions: [
      ['Registre soutenu', 'Niveau de langue adapté aux écrits professionnels.'],
      ['Compte rendu', 'Texte qui rapporte fidèlement et objectivement une réunion ou un événement.'],
      ['Synthèse', 'Texte qui regroupe l’essentiel de plusieurs documents.'],
    ],
  },
  {
    slug: 'arabe', category: 'generales', name: 'Arabe', short: 'AR', icon: 'BookOpenText', color: '#1f8a4c',
    tagline: 'اللغة العربية والتواصل',
    description: 'Expression écrite et orale en arabe, rédaction administrative et communication professionnelle.',
    chapters: [
      { id: 'ch1', title: 'Rédaction administrative — التحرير الإداري' },
      { id: 'ch2', title: 'Expression écrite — التعبير الكتابي' },
      { id: 'ch3', title: 'Communication orale — التواصل الشفهي' },
    ],
    definitions: [
      ['الرسالة الإدارية', 'Lettre administrative : écrit officiel adressé à une administration.'],
      ['أدوات الربط', 'Connecteurs logiques qui relient les idées d’un texte.'],
    ],
  },
  {
    slug: 'anglais', category: 'generales', name: 'Anglais', short: 'EN', icon: 'Globe', color: '#2e5fa8',
    tagline: 'English for IT professionals',
    description: 'Grammaire essentielle, vocabulaire technique de l’informatique, e-mails professionnels et entretien en anglais.',
    chapters: [
      { id: 'ch1', title: 'Grammar essentials' },
      { id: 'ch2', title: 'IT vocabulary' },
      { id: 'ch3', title: 'Professional communication' },
      { id: 'ch4', title: 'Job interview and CV' },
    ],
    definitions: [
      ['Bug', 'An error in a program that causes unexpected behaviour.'],
      ['Deploy', 'To make an application available on a server.'],
      ['Requirement', 'A need the software must satisfy.'],
    ],
  },
  {
    slug: 'soft-skills', category: 'generales', name: 'Soft Skills', short: 'Soft', icon: 'Users', color: '#b7791f',
    tagline: 'Compétences humaines et professionnelles',
    description: 'Communication, travail en équipe, gestion du temps, méthodes agiles et préparation au stage.',
    chapters: [
      { id: 'ch1', title: 'Communication et travail en équipe' },
      { id: 'ch2', title: 'Organisation et gestion du temps' },
      { id: 'ch3', title: 'Stage et entretien' },
    ],
    definitions: [
      ['Écoute active', 'Écouter pour comprendre, reformuler et poser des questions.'],
      ['Scrum', 'Méthode agile organisée en sprints courts avec des rôles définis.'],
    ],
  },
  {
    slug: 'pie', category: 'generales', name: 'PIE', short: 'PIE', icon: 'Lightbulb', color: '#9a4fd1',
    tagline: 'Programme d’Innovation Entrepreneuriale',
    description: 'Esprit d’entreprendre, créativité, design thinking, modèle économique et pitch d’un projet innovant.',
    chapters: [
      { id: 'ch1', title: 'Esprit entrepreneurial' },
      { id: 'ch2', title: 'Créativité et design thinking' },
      { id: 'ch3', title: 'Modèle économique' },
      { id: 'ch4', title: 'Prototype et pitch' },
    ],
    definitions: [
      ['Proposition de valeur', 'Ce qui rend une offre utile et différente pour ses clients.'],
      ['Prototype', 'Première version simple d’une solution pour la tester.'],
      ['Pitch', 'Présentation courte et convaincante d’un projet.'],
    ],
  },
];

// Anciennes matières fusionnées
export const SUBJECT_ALIASES = { python: 'algorithmique' };
export const getSubject = (slug) => SUBJECTS.find((s) => s.slug === (SUBJECT_ALIASES[slug] || slug));
export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
export const subjectsOf = (categoryId) => SUBJECTS.filter((s) => s.category === categoryId);

// Groupe des documents qui couvrent tout le module (résumés officiels, TP complets…).
export const MODULE_CHAPTER = { id: 'module', title: 'Supports complets du module', module: true };

// Chapitres d'une matière, précédés du groupe « module » si des ressources y sont rangées.
// Chaque chapitre reçoit `num` (numéro affiché) ; le groupe module n'en a pas.
// Les chapitres encore vides sont masqués jusqu'à ce qu'ils aient du contenu.
export function chaptersOf(s, items) {
  const list = s.chapters.map((c, i) => ({ ...c, num: i + 1 })).filter((c) => items.some((r) => r.chapter === c.id));
  return items.some((r) => r.chapter === 'module') ? [MODULE_CHAPTER, ...list] : list;
}
