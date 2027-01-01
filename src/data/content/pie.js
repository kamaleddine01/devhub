// Contenu de la matière « PIE — Programme d'Innovation Entrepreneuriale ».
export default [
  {
    category: 'cours', kind: 'lecon', chapter: 'ch2', level: 'debutant', minutes: 12, date: '2026-10-21',
    title: 'Le design thinking en 5 étapes',
    description: 'Une méthode pour partir des besoins réels des utilisateurs.',
    content: [
      { list: ['Empathie : observer et interroger les futurs utilisateurs', 'Définition : formuler précisément le problème à résoudre', 'Idéation : produire beaucoup d’idées sans les juger', 'Prototype : fabriquer vite une version simple', 'Test : faire essayer, écouter, améliorer'] },
      { note: 'Le design thinking n’est pas linéaire : on revient souvent à une étape précédente après un test.' },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch3', level: 'debutant', minutes: 15, date: '2026-11-04',
    title: 'Le Business Model Canvas',
    description: 'Décrire un projet en 9 blocs sur une seule page.',
    content: [
      { list: ['Segments de clients : pour qui ?', 'Proposition de valeur : quel problème résolvez-vous ?', 'Canaux : comment atteindre les clients ?', 'Relations clients : comment les fidéliser ?', 'Sources de revenus : qui paie, et comment ?', 'Ressources clés : de quoi avez-vous besoin ?', 'Activités clés : que devez-vous faire ?', 'Partenaires clés : avec qui travailler ?', 'Structure de coûts : combien cela coûte ?'] },
      { def: ['Proposition de valeur', 'Ce qui rend votre offre utile et différente pour un segment de clients précis.'] },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch4', level: 'debutant', minutes: 20, date: '2026-11-18', title: 'Réussir son pitch', description: 'Structure d’un pitch de 3 minutes et erreurs à éviter.', file: null },

  {
    category: 'exercices', type: 'tp', chapter: 'ch3', level: 'intermediaire', minutes: 90,
    title: 'Remplir le Business Model Canvas de votre idée',
    description: 'En équipe, choisir une idée de projet numérique (application, service, plateforme) et compléter les 9 blocs du Business Model Canvas.',
    hints: ['Commencez par les segments de clients et la proposition de valeur.', 'Une idée par post-it, des phrases courtes.'],
  },
];
