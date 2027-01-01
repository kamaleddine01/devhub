// « Nouveautés » affichées sur l'accueil. Ajoutez les nouvelles entrées EN HAUT de la liste.
// link : un nom de route ('#matiere-python', '#editeur'…) ; doc : { subject, title } pour viser une leçon précise.
export default [
  { date: '2026-12-26', title: 'M102 : tous les exercices corrigés', text: '251 corrections ajoutées : les 393 exercices du module ont maintenant leur corrigé, en algorithme ou en Python, chacun testé avec les exemples de l’énoncé.', link: '#matiere-algorithmique-exercices', icon: 'PencilRuler' },
  { date: '2026-12-26', title: 'M102 : 64 exercices de plus', text: 'Les 40 exercices de conditions, 20 exercices de fonctions et procédures corrigés en Python, la portée des variables, et le cours d’introduction de la formatrice.', link: '#matiere-algorithmique-exercices', icon: 'PencilRuler' },
  { date: '2026-12-20', title: 'M102 : 4 sujets d’examen corrigés', text: 'EFM régional 2024-2025, EFM 2022-2023, contrôle n°1 et un exercice Python, avec les corrigés DEVHUB, plus 5 nouvelles séries et un TD de 60 exercices corrigés.', link: '#matiere-algorithmique-examens', icon: 'GraduationCap' },
  { date: '2026-12-20', title: 'Algorithmique & Python réunis', text: 'Le module M102 en une seule matière : l’algorithmique puis Python, avec un examen blanc de 61 questions.', link: '#matiere-algorithmique', icon: 'Binary' },
  { date: '2026-12-16', title: 'Python exécutable dans les cours', text: 'Un bouton « Exécuter » sur chaque exemple Python, et un éditeur Python complet.', link: '#editeur', icon: 'Terminal' },
  { date: '2026-12-16', title: '30 questions par examen blanc', text: 'Les 10 banques de questions ont été enrichies : fini les mêmes questions à chaque essai.', link: '#qcm', icon: 'GraduationCap' },
  { date: '2026-12-16', title: 'Progression et cartes de révision', text: 'Marquez vos cours lus et vos exercices terminés, et révisez les définitions avec des cartes.', link: '#matiere-algorithmique', icon: 'Layers' },
  { date: '2026-12-16', title: 'Python : fichiers et exceptions', text: 'Nouvelle leçon : open(), with, try / except / finally.', doc: { subject: 'algorithmique', title: 'Lire et écrire des fichiers, gérer les erreurs' }, icon: 'Terminal' },
  { date: '2026-12-09', title: 'Nouvelle matière : Métier et formation', text: 'Leçons, documents officiels, sujets de contrôle et d’EFM avec éléments de réponse.', link: '#matiere-metier-formation', icon: 'Briefcase' },
  { date: '2026-12-08', title: '≈ 250 exercices des formateurs', text: 'Les séries d’algorithmique et de Python, lisibles en ligne avec des corrections.', link: '#matiere-algorithmique-exercices', icon: 'PencilRuler' },
  { date: '2026-12-08', title: 'Les documents du Drive', text: 'Cours officiels, TP, cahiers d’exercices et sujets d’EFM de 2022 à 2025.', link: '#matiere-html-css-examens', icon: 'FolderOpen' },
];
