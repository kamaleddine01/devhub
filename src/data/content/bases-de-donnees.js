// Contenu de la matière « Bases de données ».
export default [
  { category: 'cours', kind: 'pdf', chapter: 'ch1', level: 'debutant', minutes: 45, date: '2026-10-22', title: 'Modélisation : du MCD au MLD', description: 'Entités, associations, cardinalités et passage au modèle relationnel.', file: null },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'debutant', minutes: 15, date: '2026-10-23',
    title: 'Les règles de passage MCD → MLD',
    description: 'Transformer entités et associations en tables.',
    content: [
      { list: ['Chaque entité devient une table ; son identifiant devient la clé primaire', 'Association 1,N : la clé primaire du côté N migre comme clé étrangère vers l’autre table', 'Association N,N : on crée une table d’association dont la clé primaire combine les deux clés'] },
      { code: 'GROUPE (id_groupe, libelle)\nSTAGIAIRE (id_stagiaire, nom, prenom, #id_groupe)\nMODULE (id_module, intitule)\nEVALUER (#id_stagiaire, #id_module, note)', lang: 'text' },
      { def: ['Cardinalité', 'Nombre minimum et maximum de fois qu’une entité participe à une association (0,1 / 1,1 / 0,N / 1,N).'] },
    ],
  },
  { category: 'cours', kind: 'prof', chapter: 'ch2', level: 'debutant', minutes: 30, date: '2026-10-29', title: 'Script SQL de la base « Gestion_Stagiaires »', description: 'Base de travail fournie par le formateur pour les TP.', file: null },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch3', level: 'debutant', minutes: 18, date: '2026-11-05',
    title: 'Requêtes SELECT : filtrer et trier',
    description: 'SELECT, WHERE, ORDER BY, LIMIT et opérateurs.',
    content: [
      { code: 'SELECT nom, prenom, moyenne\nFROM stagiaire\nWHERE groupe = \'DEV101\'\n  AND moyenne >= 12\nORDER BY moyenne DESC\nLIMIT 10;', lang: 'sql' },
      { list: ['WHERE filtre les lignes', 'LIKE \'A%\' : commence par A', 'BETWEEN 10 AND 15 : bornes incluses', 'IS NULL pour tester une valeur absente (jamais = NULL)'] },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch4', level: 'intermediaire', minutes: 22, date: '2026-11-13',
    title: 'Les jointures expliquées simplement',
    description: 'INNER JOIN et LEFT JOIN avec un exemple concret.',
    content: [
      { code: 'SELECT s.nom, g.libelle\nFROM stagiaire s\nINNER JOIN groupe g ON g.id = s.groupe_id;', lang: 'sql' },
      { list: ['INNER JOIN : uniquement les lignes qui ont une correspondance des deux côtés', 'LEFT JOIN : toutes les lignes de gauche, même sans correspondance (NULL à droite)'] },
      { note: 'Astuce : un LEFT JOIN suivi de WHERE droite.id IS NULL trouve les éléments « orphelins ».' },
    ],
  },
  {
    category: 'cours', kind: 'resume', chapter: 'ch5', level: 'intermediaire', minutes: 6, date: '2026-11-19',
    title: 'Fiche résumé : GROUP BY et HAVING',
    description: 'COUNT, SUM, AVG, MIN, MAX par groupe.',
    content: [
      { code: 'SELECT groupe_id, COUNT(*) AS effectif, AVG(moyenne) AS moy\nFROM stagiaire\nGROUP BY groupe_id\nHAVING COUNT(*) > 20;', lang: 'sql' },
      { list: ['WHERE filtre les lignes avant le regroupement', 'HAVING filtre les groupes après le regroupement', 'Toute colonne du SELECT doit être agrégée ou dans le GROUP BY'] },
    ],
  },
  {
    category: 'cours', kind: 'exemple', chapter: 'ch6', level: 'intermediaire', minutes: 10, date: '2026-11-26',
    title: 'INSERT, UPDATE et DELETE',
    description: 'Ajouter, modifier et supprimer des lignes sans risque.',
    content: [
      { code: "INSERT INTO stagiaire (nom, prenom, groupe_id)\nVALUES ('Amrani', 'Sara', 1);\n\nUPDATE stagiaire\nSET moyenne = 15.5\nWHERE id = 12;\n\nDELETE FROM stagiaire\nWHERE id = 12;", lang: 'sql' },
      { note: 'Un UPDATE ou un DELETE sans WHERE modifie ou supprime toutes les lignes de la table. Écrivez toujours le WHERE en premier.' },
    ],
  },

  {
    category: 'exercices', type: 'application', chapter: 'ch3', level: 'debutant', minutes: 10,
    title: 'Stagiaires admis du groupe DEV101',
    description: 'Table stagiaire(id, nom, prenom, groupe, moyenne). Afficher nom et prénom des stagiaires de DEV101 ayant au moins 10, du meilleur au moins bon.',
    hints: ['WHERE avec AND.', 'ORDER BY … DESC.'],
    solution: { lang: 'sql', code: "SELECT nom, prenom, moyenne\nFROM stagiaire\nWHERE groupe = 'DEV101' AND moyenne >= 10\nORDER BY moyenne DESC;", explain: 'Les chaînes s’écrivent entre apostrophes simples en SQL.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch5', level: 'intermediaire', minutes: 20,
    title: 'Effectif et moyenne par groupe',
    description: 'Afficher pour chaque groupe le nombre de stagiaires et la moyenne générale, uniquement pour les groupes de plus de 15 stagiaires.',
    hints: ['GROUP BY groupe', 'HAVING pour filtrer les groupes.'],
    solution: { lang: 'sql', code: 'SELECT groupe, COUNT(*) AS effectif, ROUND(AVG(moyenne), 2) AS moyenne_groupe\nFROM stagiaire\nGROUP BY groupe\nHAVING COUNT(*) > 15;', explain: 'HAVING s’applique après le regroupement, contrairement à WHERE.' },
  },
  {
    category: 'exercices', type: 'probleme', chapter: 'ch5', level: 'avance', minutes: 25,
    title: 'Au-dessus de la moyenne de leur groupe',
    description: 'Lister les stagiaires dont la moyenne dépasse la moyenne de leur propre groupe (sous-requête corrélée).',
    hints: ['La sous-requête utilise l’alias de la requête principale.'],
  },
  {
    category: 'exercices', type: 'tp', chapter: 'ch2', level: 'avance', minutes: 150,
    title: 'TP : base de données d’une auto-école',
    description: 'MCD (candidat, moniteur, véhicule, leçon, examen), script de création avec clés étrangères, puis 15 requêtes : jointures, regroupements et sous-requêtes.',
    hints: ['Validez le MCD avant d’écrire le SQL.', 'Insérez un jeu de données de test réaliste.'],
  },

  { category: 'examens', kind: 'blanc', title: 'Examen blanc interactif — SQL', description: '8 questions : SELECT, jointures, regroupements et clés.', year: 2026, duration: 12, points: 20, quiz: { count: 8 } },
  { category: 'examens', kind: 'efm', title: 'EFM Bases de données', description: 'Modélisation et requêtes SQL.', year: 2025, session: 'Session de juin', duration: 150, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'efm', title: 'EFM Bases de données', description: 'Modélisation, création et interrogation.', year: 2024, session: 'Session de juin', duration: 150, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'ancien', title: 'Contrôle continu — jointures', description: 'Cinq requêtes sur une base fournie.', year: 2024, session: 'Semestre 2', duration: 60, points: 20, file: null, correction: null },
];
