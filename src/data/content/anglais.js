// Contenu de la matière « Anglais ».
export default [
  {
    category: 'cours', kind: 'resume', chapter: 'ch1', level: 'debutant', minutes: 6, date: '2026-10-05',
    title: 'Present simple vs present continuous',
    description: 'When to use each tense, with IT examples.',
    content: [
      { list: ['Present simple — habits and facts: “The server restarts every night.”', 'Present continuous — actions happening now: “I am fixing a bug.”', 'Signal words: always, every day → simple ; now, at the moment → continuous'] },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch2', level: 'debutant', minutes: 15, date: '2026-10-19',
    title: 'IT vocabulary essentials',
    description: 'The 20 words every developer uses in English.',
    content: [
      { list: ['bug — an error in a program', 'to debug — to find and fix errors', 'to deploy — to put an application online', 'repository (repo) — a project folder tracked by Git', 'to commit — to save a set of changes in Git', 'feature — a functionality of the software', 'requirement — a need the software must satisfy', 'release — a published version', 'backend / frontend — server side / user interface', 'database — an organised collection of data'] },
      { note: 'Most programming documentation is in English: learning this vocabulary makes you faster on every project.' },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch3', level: 'intermediaire', minutes: 12, date: '2026-11-02',
    title: 'Writing a professional email in English',
    description: 'Structure, useful phrases and tone.',
    content: [
      { code: 'Subject: Internship application — Web Developer\n\nDear Mr Benali,\n\nI am a first-year Digital Development student and I am writing\nto apply for a one-month internship starting on 2 March.\n\nPlease find my CV attached. I would be happy to discuss\nthis opportunity with you.\n\nKind regards,\nSara El Amrani', lang: 'text' },
      { list: ['Dear + name (or Dear Sir or Madam)', 'I am writing to… — states the purpose', 'Please find attached… — for attachments', 'Kind regards / Best regards — neutral closing'] },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch4', level: 'intermediaire', minutes: 25, date: '2026-11-23', title: 'Job interview: 15 common questions', description: 'Typical questions and model answers for an IT internship interview.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch2', level: 'debutant', minutes: 10,
    title: 'Translate technical sentences',
    description: 'Traduire en anglais : 1) « J’ai corrigé le bug hier. » 2) « L’application sera déployée vendredi. » 3) « Envoie tes modifications sur le dépôt. »',
    hints: ['Passé simple pour une action terminée à un moment précis.', 'Futur passif : will be + participe passé.'],
    solution: { lang: 'text', code: '1) I fixed the bug yesterday.\n2) The application will be deployed on Friday.\n3) Push your changes to the repository.', explain: '« Envoyer sur le dépôt » se dit to push to the repository en vocabulaire Git.' },
  },

  { category: 'examens', kind: 'efm', title: 'EFM Anglais technique', description: 'Reading comprehension and professional writing.', year: 2025, session: 'Session de juin', duration: 90, points: 40, file: null, correction: null },
];
