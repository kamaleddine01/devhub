// Les trois sections de chaque matière et les types de ressources qu'elles contiennent.

export const SECTIONS = [
  { id: 'cours', label: 'Cours & Documentations', short: 'Cours', icon: 'BookOpen', desc: 'Leçons, supports PDF, documents des formateurs, définitions et exemples, organisés par chapitre.' },
  { id: 'exercices', label: 'Applications & Exercices', short: 'Exercices', icon: 'PencilRuler', desc: 'Exercices d’application, travaux pratiques et problèmes, du plus simple au plus avancé, avec corrections.' },
  { id: 'examens', label: 'Examens & EFM', short: 'Examens', icon: 'GraduationCap', desc: 'EFM, examens régionaux, anciens examens, examens blancs et corrigés, classés par année.' },
];

// Section « Cours & Documentations »
export const COURS_KINDS = {
  lecon: { label: 'Leçon', plural: 'Leçons', icon: 'BookOpenText', color: '#2f4bdb' },
  pdf: { label: 'Support PDF', plural: 'Supports PDF', icon: 'FileText', color: '#d1453b' },
  prof: { label: 'Document formateur', plural: 'Documents formateurs', icon: 'FolderOpen', color: '#b7791f' },
  resume: { label: 'Fiche résumé', plural: 'Fiches résumés', icon: 'NotebookPen', color: '#0f8a5f' },
  exemple: { label: 'Exemple commenté', plural: 'Exemples', icon: 'Code2', color: '#6d4cdb' },
};

// Section « Applications & Exercices »
export const EXERCICE_TYPES = {
  application: { label: 'Exercice d’application', plural: 'Applications' },
  tp: { label: 'Travaux pratiques', plural: 'Travaux pratiques' },
  probleme: { label: 'Problème à résoudre', plural: 'Problèmes' },
  serie: { label: 'Série d’exercices', plural: 'Séries d’exercices' },
};

// Section « Examens & EFM »
export const EXAM_KINDS = {
  efm: { label: 'EFM', plural: 'EFM', long: 'Examen de fin de module', color: '#2f4bdb' },
  regional: { label: 'EFM régional', plural: 'EFM régionaux', long: 'Examen régional', color: '#0e9384' },
  cc: { label: 'Contrôle continu', plural: 'Contrôles continus', long: 'Contrôle en cours de module', color: '#7c3aed' },
  ancien: { label: 'Ancien examen', plural: 'Anciens examens', long: 'Contrôle ou examen des sessions passées', color: '#64748b' },
  blanc: { label: 'Examen blanc', plural: 'Examens blancs', long: 'Entraînement en conditions réelles', color: '#c2418f' },
};

export const LEVELS = {
  debutant: { label: 'Débutant', color: '#0f8a5f', rank: 1 },
  intermediaire: { label: 'Intermédiaire', color: '#b7791f', rank: 2 },
  avance: { label: 'Avancé', color: '#d1453b', rank: 3 },
};
