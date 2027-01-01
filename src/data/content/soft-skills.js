// Contenu de la matière « Soft Skills ».
export default [
  { category: 'cours', kind: 'pdf', chapter: 'ch1', level: 'debutant', minutes: 25, date: '2026-10-05', title: 'Introduction à Scrum', description: 'Rôles, sprints et cérémonies agiles.', file: null },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch2', level: 'debutant', minutes: 10, date: '2026-10-11',
    title: 'Organiser ses révisions avec la méthode Pomodoro',
    description: 'Travailler par blocs de 25 minutes.',
    content: [
      { list: ['Choisir une seule tâche', '25 minutes de concentration totale, téléphone hors de portée', '5 minutes de pause', 'Après 4 blocs, une pause longue de 15 à 30 minutes'] },
      { note: 'Combinez avec les examens blancs DEVHUB : un bloc de cours, puis un QCM pour vérifier ce que vous avez retenu.' },
    ],
  },
  {
    category: 'cours', kind: 'resume', chapter: 'ch3', level: 'debutant', minutes: 6, date: '2026-11-17',
    title: 'Fiche résumé : préparer un entretien de stage',
    description: 'Les questions classiques et comment y répondre.',
    content: [
      { list: ['« Présentez-vous » : parcours, compétences, projet en 1 minute', '« Pourquoi notre entreprise ? » : montrez que vous vous êtes renseigné', '« Un projet dont vous êtes fier ? » : contexte, votre rôle, résultat', 'Préparez 2 questions à poser au recruteur', 'Ayez votre portfolio GitHub prêt à montrer'] },
    ],
  },

  {
    category: 'exercices', type: 'application', chapter: 'ch3', level: 'debutant', minutes: 20,
    title: 'Pitch de présentation en 60 secondes',
    description: 'Rédiger puis chronométrer votre présentation pour un entretien de stage : qui vous êtes, ce que vous savez faire, ce que vous cherchez.',
    hints: ['Trois parties de 20 secondes.', 'Terminez par une phrase tournée vers l’entreprise.'],
  },

  { category: 'examens', kind: 'ancien', title: 'Évaluation — mise en situation d’entretien', description: 'Grille d’évaluation de l’entretien simulé.', year: 2025, session: 'Semestre 2', duration: 20, points: 20, file: null, correction: null },
];
