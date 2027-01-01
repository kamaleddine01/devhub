// Contenu de la matière « Programmation Orientée Objet ».
export default [
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'intermediaire', minutes: 20, date: '2026-11-08',
    title: 'Classes et objets en Python',
    description: 'Constructeur, attributs d’instance et méthodes.',
    content: [
      { code: 'class Stagiaire:\n    def __init__(self, nom, groupe):\n        self.nom = nom\n        self.groupe = groupe\n        self.notes = []\n\n    def ajouter_note(self, note):\n        self.notes.append(note)\n\n    def moyenne(self):\n        return sum(self.notes) / len(self.notes) if self.notes else 0\n\n\nsara = Stagiaire("Sara", "DEV101")\nsara.ajouter_note(15)\nprint(sara.moyenne())', lang: 'python' },
      { list: ['Une classe est un plan, un objet est une instance de ce plan', '__init__ est appelé à la création de l’objet', 'self désigne l’objet courant'] },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch2', level: 'intermediaire', minutes: 30, date: '2026-11-11', title: 'Encapsulation et propriétés', description: 'Attributs privés, getters/setters et @property.', file: null },
  {
    category: 'cours', kind: 'exemple', chapter: 'ch3', level: 'intermediaire', minutes: 12, date: '2026-11-14',
    title: 'Héritage : Personne → Formateur',
    description: 'Réutiliser du code avec super() et redéfinir une méthode.',
    content: [
      { code: 'class Personne:\n    def __init__(self, nom):\n        self.nom = nom\n    def presenter(self):\n        return f"Je suis {self.nom}"\n\nclass Formateur(Personne):\n    def __init__(self, nom, module):\n        super().__init__(nom)\n        self.module = module\n    def presenter(self):              # redéfinition\n        return super().presenter() + f", formateur en {self.module}"', lang: 'python' },
    ],
  },
  {
    category: 'cours', kind: 'resume', chapter: 'ch4', level: 'intermediaire', minutes: 6, date: '2026-11-21',
    title: 'Fiche résumé : les 4 piliers de la POO',
    description: 'Encapsulation, héritage, polymorphisme, abstraction.',
    content: [
      { list: ['Encapsulation : cacher l’état interne (attributs privés, propriétés)', 'Héritage : une classe fille reprend et étend une classe mère', 'Polymorphisme : une même méthode, des comportements différents selon l’objet', 'Abstraction : exposer le « quoi », masquer le « comment » (classes abstraites)'] },
    ],
  },
  { category: 'cours', kind: 'prof', chapter: 'ch4', level: 'avance', minutes: 45, date: '2026-11-26', title: 'Étude de cas — gestion d’une bibliothèque', description: 'Diagramme de classes et sujet du formateur.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch2', level: 'intermediaire', minutes: 25,
    title: 'Classe CompteBancaire',
    description: 'Créer une classe CompteBancaire avec titulaire, solde privé, deposer(), retirer() (refusé si solde insuffisant) et afficher().',
    hints: ['Attribut __solde pour le rendre privé.', 'Levez une ValueError pour un montant invalide.'],
    solution: { lang: 'python', code: 'class CompteBancaire:\n    def __init__(self, titulaire, solde=0):\n        self.titulaire = titulaire\n        self.__solde = solde\n\n    def deposer(self, montant):\n        if montant <= 0:\n            raise ValueError("Montant invalide")\n        self.__solde += montant\n\n    def retirer(self, montant):\n        if montant > self.__solde:\n            raise ValueError("Solde insuffisant")\n        self.__solde -= montant\n\n    @property\n    def solde(self):\n        return self.__solde\n\n    def afficher(self):\n        print(f"{self.titulaire} : {self.__solde:.2f} DH")', explain: 'Le solde n’est modifiable que via les méthodes : c’est l’encapsulation. @property permet de le lire sans le modifier.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch4', level: 'avance', minutes: 35,
    title: 'Formes géométriques et polymorphisme',
    description: 'Classe abstraite Forme avec aire() et perimetre(). Sous-classes Cercle, Rectangle, Carre. Calculer l’aire totale d’une liste de formes.',
    hints: ['from abc import ABC, abstractmethod', 'Carre peut hériter de Rectangle.'],
  },
  {
    category: 'exercices', type: 'tp', chapter: 'ch3', level: 'avance', minutes: 120,
    title: 'TP : gestion d’une bibliothèque',
    description: 'Classes Livre, Adherent et Bibliotheque : emprunter, rendre, lister les livres disponibles, limiter à 3 emprunts par adhérent.',
    hints: ['Commencez par le diagramme de classes.', 'La Bibliotheque contient deux listes : livres et adhérents.'],
  },

  { category: 'examens', kind: 'blanc', title: 'Examen blanc interactif — POO', description: '8 questions sur classes, héritage et encapsulation.', year: 2026, duration: 12, points: 20, quiz: { count: 8 } },
  { category: 'examens', kind: 'efm', title: 'EFM Programmation Orientée Objet', description: 'Modélisation et implémentation d’un cas pratique.', year: 2025, session: 'Session de juin', duration: 180, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'ancien', title: 'Contrôle continu — classes et héritage', description: 'Questions de cours et exercice court.', year: 2025, session: 'Semestre 2', duration: 60, points: 20, file: null, correction: null },
];
