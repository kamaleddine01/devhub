// Contenu de la matière « Français ».
export default [
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'debutant', minutes: 12, date: '2026-10-12',
    title: 'Rédiger un e-mail professionnel',
    description: 'Objet, formule d’appel, corps, formule de politesse.',
    content: [
      { code: 'Objet : Demande de stage — Développement Digital\n\nMadame, Monsieur,\n\nStagiaire en 1re année de Développement Digital,\nje me permets de vous adresser ma candidature pour un stage\nd’un mois à partir du 2 mars.\n\nVous trouverez ci-joint mon CV. Je reste à votre disposition\npour un entretien.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\nPrénom NOM', lang: 'text' },
      { list: ['Un objet précis et court', 'Une idée par paragraphe', 'Relire l’orthographe avant l’envoi'] },
    ],
  },
  {
    category: 'cours', kind: 'resume', chapter: 'ch2', level: 'debutant', minutes: 5, date: '2026-10-26',
    title: 'Fiche résumé : le compte rendu de réunion',
    description: 'Structure type et règles de rédaction.',
    content: [
      { list: ['En-tête : date, lieu, participants, objet', 'Points abordés, dans l’ordre du jour', 'Décisions prises', 'Actions : qui fait quoi, pour quand', 'Style : présent, phrases courtes, neutre'] },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch3', level: 'debutant', minutes: 25, date: '2026-11-09', title: 'Réussir sa présentation orale de projet', description: 'Plan, supports visuels et gestion du stress.', file: null },
  { category: 'cours', kind: 'prof', chapter: 'ch1', level: 'debutant', minutes: 20, date: '2026-10-15', title: 'Exercices de reformulation', description: 'Fiche d’exercices du formateur.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch1', level: 'debutant', minutes: 15,
    title: 'Corriger un e-mail mal rédigé',
    description: 'Réécrire ce message de façon professionnelle : « slt jveux savoir si ya un stage dispo stp merci ».',
    hints: ['Formule d’appel, présentation, demande claire, formule de politesse.'],
    solution: { lang: 'text', code: 'Objet : Demande d’information — stage\n\nMadame, Monsieur,\n\nStagiaire en Développement Digital, je souhaiterais savoir\nsi votre entreprise propose des stages pour le mois de mars.\n\nJe vous remercie par avance pour votre réponse.\n\nCordialement,\nPrénom NOM', explain: 'On remplace le langage SMS par des phrases complètes et on précise l’objet de la demande.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch2', level: 'intermediaire', minutes: 30,
    title: 'Compte rendu d’une réunion de projet',
    description: 'À partir des notes brutes d’une réunion d’équipe (fournies en séance), rédiger un compte rendu structuré d’une page.',
    hints: ['Utilisez la fiche résumé du chapitre 2 comme plan.'],
  },

  { category: 'examens', kind: 'efm', title: 'EFM Français — communication écrite', description: 'Compréhension d’un texte et production écrite professionnelle.', year: 2025, session: 'Session de juin', duration: 120, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'ancien', title: 'Évaluation orale — présentation de projet', description: 'Grille d’évaluation de l’oral.', year: 2024, session: 'Semestre 2', duration: 15, points: 20, file: null, correction: null },
];
