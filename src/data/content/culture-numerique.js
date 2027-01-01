// Contenu de la matière « Culture numérique ».
export default [
  { category: 'cours', kind: 'pdf', chapter: 'ch1', level: 'debutant', minutes: 30, date: '2026-10-01', title: 'Architecture d’un ordinateur', description: 'Processeur, mémoire, stockage et périphériques.', file: null },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch2', level: 'debutant', minutes: 15, date: '2026-10-07',
    title: 'Adresse IP, DNS et routeur',
    description: 'Comprendre le trajet d’une donnée sur Internet.',
    content: [
      { list: ['Adresse IP : identifiant d’un appareil sur un réseau (ex. 192.168.1.10)', 'Routeur : relie votre réseau local à Internet', 'DNS : annuaire qui traduit google.com en adresse IP', 'HTTPS : HTTP chiffré, repérable au cadenas'] },
      { h: 'Que se passe-t-il quand vous tapez une adresse ?' },
      { list: ['Le DNS traduit le nom de domaine en adresse IP', 'Le navigateur envoie une requête HTTP au serveur', 'Le serveur répond avec un code (200, 404…) et du contenu', 'Le navigateur affiche la page'] },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch3', level: 'debutant', minutes: 12, date: '2026-10-27',
    title: 'Travailler à plusieurs avec les outils collaboratifs',
    description: 'Stockage en ligne, documents partagés et bonnes pratiques.',
    content: [
      { list: ['Stocker les fichiers du projet dans un dossier partagé unique', 'Nommer les fichiers de façon claire : 2026-11-Rapport-Groupe3-v2', 'Utiliser les commentaires plutôt que modifier le texte des autres', 'Gérer les droits : lecture seule ou modification'] },
      { def: ['Cloud', 'Services et stockage accessibles à distance via Internet.'] },
    ],
  },
  { category: 'cours', kind: 'prof', chapter: 'ch4', level: 'debutant', minutes: 20, date: '2026-11-01', title: 'Loi 09-08 et protection des données personnelles', description: 'Support du formateur sur le cadre marocain.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch1', level: 'debutant', minutes: 10,
    title: 'Identifier les composants d’un ordinateur',
    description: 'Pour chaque composant (processeur, RAM, SSD, carte graphique, alimentation), indiquer son rôle en une phrase.',
    hints: ['Distinguez mémoire volatile et stockage permanent.'],
    solution: { lang: 'text', code: 'Processeur : exécute les instructions des programmes\nRAM : mémoire de travail rapide, effacée à l’extinction\nSSD : stockage permanent des fichiers et du système\nCarte graphique : calcule et affiche les images\nAlimentation : fournit l’énergie à tous les composants', explain: 'La RAM est volatile, le SSD conserve les données sans courant.' },
  },
  {
    category: 'exercices', type: 'probleme', chapter: 'ch4', level: 'debutant', minutes: 20,
    title: 'Mon empreinte numérique',
    description: 'Lister les services en ligne que vous utilisez, les données personnelles que chacun possède sur vous et une action pour réduire cette exposition.',
    hints: ['Pensez aux réseaux sociaux, applications de messagerie, comptes scolaires.'],
  },

  { category: 'examens', kind: 'blanc', title: 'Examen blanc interactif — Culture numérique', description: '7 questions sur le matériel, les réseaux et les usages.', year: 2026, duration: 10, points: 20, quiz: { count: 7 } },
  { category: 'examens', kind: 'ancien', title: 'Contrôle — culture numérique', description: 'Questions de cours.', year: 2024, session: 'Semestre 1', duration: 45, points: 20, file: null, correction: null },
];
