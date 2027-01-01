// Contenu de la matière « JavaScript ».
export default [
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'debutant', minutes: 15, date: '2026-11-03',
    title: 'let, const et les types',
    description: 'Déclarer des variables proprement en JavaScript moderne.',
    content: [
      { code: 'const filiere = "Développement Digital"; // ne sera pas réaffectée\nlet compteur = 0;                         // va changer\ncompteur++;\n\ntypeof 42;        // "number"\ntypeof "42";      // "string"\ntypeof true;      // "boolean"\ntypeof undefined; // "undefined"', lang: 'js' },
      { note: 'Règle simple : const par défaut, let si la valeur doit changer, jamais var.' },
    ],
  },
  {
    category: 'cours', kind: 'exemple', chapter: 'ch3', level: 'intermediaire', minutes: 10, date: '2026-11-15',
    title: 'map, filter, reduce sur une liste de stagiaires',
    description: 'Transformer des tableaux sans boucle for.',
    content: [
      { code: 'const stagiaires = [\n  { nom: "Sara", note: 15 },\n  { nom: "Youssef", note: 9 },\n  { nom: "Imane", note: 17 },\n];\n\nconst admis = stagiaires.filter(s => s.note >= 10);\nconst noms = admis.map(s => s.nom);            // ["Sara", "Imane"]\nconst moyenne = stagiaires.reduce((t, s) => t + s.note, 0) / stagiaires.length;', lang: 'js' },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch4', level: 'intermediaire', minutes: 20, date: '2026-11-12',
    title: 'Sélectionner et modifier le DOM',
    description: 'querySelector, textContent, classList et createElement.',
    content: [
      { code: 'const titre = document.querySelector("h1");\ntitre.textContent = "Bonjour DEVHUB";\ntitre.classList.add("actif");\n\nconst li = document.createElement("li");\nli.textContent = "Nouvelle tâche";\ndocument.querySelector("#liste").append(li);', lang: 'js' },
      { note: 'Préférez textContent à innerHTML pour du texte saisi par l’utilisateur : c’est plus sûr.' },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch5', level: 'intermediaire', minutes: 35, date: '2026-11-18', title: 'Gestion des événements', description: 'addEventListener, objet event, délégation.', file: null },
  {
    category: 'cours', kind: 'resume', chapter: 'ch5', level: 'intermediaire', minutes: 5, date: '2026-11-19',
    title: 'Fiche résumé : les événements courants',
    description: 'click, input, change, submit, keydown.',
    content: [
      { list: ['click : clic sur un élément', 'input : à chaque modification d’un champ', 'change : quand un champ perd le focus après modification', 'submit : envoi d’un formulaire (pensez à event.preventDefault())', 'keydown : appui sur une touche'] },
      { code: 'document.querySelector("form").addEventListener("submit", (e) => {\n  e.preventDefault();\n  console.log("Formulaire envoyé");\n});', lang: 'js' },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch6', level: 'avance', minutes: 40, date: '2026-11-25', title: 'Asynchrone : promesses, async/await et fetch', description: 'Consommer une API REST depuis le navigateur.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch5', level: 'debutant', minutes: 15,
    title: 'Compteur de clics',
    description: 'Un bouton « +1 » et un bouton « Réinitialiser » modifient un compteur affiché à l’écran.',
    hints: ['addEventListener("click", …)', 'Mettez à jour textContent.'],
    solution: { lang: 'js', code: 'let n = 0;\nconst affichage = document.querySelector("#valeur");\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  n++;\n  affichage.textContent = n;\n});\n\ndocument.querySelector("#reset").addEventListener("click", () => {\n  n = 0;\n  affichage.textContent = n;\n});', explain: 'L’état (n) vit dans une variable ; l’affichage est mis à jour après chaque modification.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch4', level: 'intermediaire', minutes: 25,
    title: 'Filtrer une liste en direct',
    description: 'Un champ de recherche filtre une liste de 20 villes marocaines à chaque frappe, sans tenir compte des majuscules.',
    hints: ['Événement "input".', 'toLowerCase() puis includes().'],
  },
  {
    category: 'exercices', type: 'tp', chapter: 'ch5', level: 'intermediaire', minutes: 180,
    title: 'TP : application To-Do List',
    description: 'Ajouter une tâche avec Entrée, cocher / décocher, filtrer (toutes, à faire, terminées), compteur de tâches restantes et sauvegarde dans localStorage.',
    hints: ['Gardez les tâches dans un tableau d’objets.', 'Une fonction afficher() reconstruit la liste après chaque action.'],
  },
  {
    category: 'exercices', type: 'probleme', chapter: 'ch6', level: 'avance', minutes: 120,
    title: 'Météo avec une API',
    description: 'Avec fetch et async/await, afficher la météo d’une ville saisie et gérer le chargement et les erreurs (ville introuvable, pas de réseau).',
    hints: ['try / catch autour de await fetch().', 'Vérifiez response.ok.'],
  },

  { category: 'examens', kind: 'blanc', title: 'Examen blanc interactif — JavaScript', description: '8 questions sur le langage, le DOM et les événements.', year: 2026, duration: 12, points: 20, quiz: { count: 8 } },
  { category: 'examens', kind: 'efm', title: 'EFM JavaScript', description: 'DOM, événements et validation de formulaire.', year: 2025, session: 'Session de juin', duration: 180, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'regional', title: 'EFM régional — Développement web dynamique', description: 'Intégration et interactions JavaScript.', year: 2025, session: 'Session normale', duration: 240, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'efm', title: 'EFM JavaScript', description: 'Questions de cours et mini-application.', year: 2024, session: 'Session de juin', duration: 180, points: 40, file: null, correction: null },
  {
    category: 'exercices', type: 'application', chapter: 'ch1', level: 'debutant', minutes: 15,
    title: 'Deviner un nombre entre 1 et 10',
    description: 'Générer un nombre aléatoire, le faire deviner avec prompt() et annoncer si l’utilisateur a gagné ou perdu.',
    hints: ['Math.random() renvoie un nombre entre 0 (inclus) et 1 (exclu) : multipliez par 10, arrondissez à l’entier inférieur, puis ajoutez 1.', 'prompt() renvoie toujours du texte : convertissez-le avec Number() avant de comparer.'],
    solution: {
      lang: 'js',
      code: 'const secret = Math.floor(Math.random() * 10) + 1;\nconst saisie = Number(prompt("Devinez un nombre entre 1 et 10 :"));\n\nif (saisie === secret) {\n  alert("Bravo, vous avez gagné !");\n} else {\n  alert(`Perdu… le nombre était ${secret}.`);\n}',
      explain: 'Math.floor(Math.random() * 10) donne un entier de 0 à 9 ; + 1 décale vers 1 à 10. Avec ===, il faut comparer deux nombres : sans Number(), "7" === 7 serait faux. Exercice envoyé par un stagiaire.',
    },
  },
];
