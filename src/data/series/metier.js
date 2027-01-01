// Questions des contrôles et de l'EFM de « Métier et formation », retranscrites avec des éléments de réponse.
const ans = (explain) => ({ explain });

export const sujets = {
  category: 'exercices', type: 'serie', chapter: 'ch4', level: 'debutant', minutes: 60,
  title: 'Questions des contrôles et de l’EFM — Métier et formation',
  description: 'Les questions des deux variantes du contrôle (30 min) et de l’exemple d’EFM, avec des éléments de réponse.',
  note: 'Éléments de réponse rédigés par DEVHUB à partir des notes de cours et des supports officiels. Développez-les avec vos propres mots le jour de l’examen.',
  file: { url: 'https://drive.google.com/drive/folders/12xucK-xoih2pqQqKcwzMw3ORRvw6tLp8', format: 'Images', pages: 2 },
  items: [
    { title: 'Contrôle V1 — Les objectifs de l’OFPPT', text: 'Citer les principaux objectifs de l’Office de la Formation Professionnelle et de la Promotion du Travail.',
      solution: ans('Former des profils qualifiés prêts pour le marché du travail ; améliorer l’employabilité et encourager l’entrepreneuriat ; perfectionner les compétences des salariés (formation continue).') },
    { title: 'Contrôle V1 — Les modes de formation', text: 'Décrire les différents modes de formation appliqués à l’OFPPT en précisant les avantages de chaque mode et ses contraintes d’application.',
      solution: ans('Résidentiel (100 % à l’établissement) : encadrement et contact direct, mais peu flexible. Alterné (≈ 50 % établissement, 50 % entreprise) : expérience réelle du métier, mais demande une entreprise d’accueil. À distance : flexible et accessible, mais moins d’échanges et plus d’autonomie exigée. Hybride : combine présentiel et en ligne (OFPPT Academy, WebForce Life).') },
    { title: 'Contrôle V2 — Le métier et ses perspectives', text: 'Décrire en quelques lignes le métier du développeur digital et ses perspectives d’emploi.',
      solution: ans('Le technicien spécialisé en Développement Digital conçoit, réalise et maintient des applications et des sites web avec des langages de programmation. Il peut se spécialiser en Full Stack, Mobile ou Réalité virtuelle / augmentée, et travailler dans une société de services informatiques, une entreprise de n’importe quel secteur (industrie, finance, gestion…) ou à son compte.') },
    { title: 'Contrôle V2 — Les aptitudes', text: 'Déterminer les aptitudes nécessaires pour pratiquer le métier d’un technicien en développement digital.',
      solution: ans('Connaissances techniques (langages, bases de données), capacité d’analyse des besoins du client, sens du service, sens des responsabilités, esprit d’initiative, rigueur et capacité à travailler en équipe.') },
    { title: 'EFM — Acronymes (8 pts)', text: 'Que signifient les acronymes suivants : NTIC, EFP ?',
      solution: ans('NTIC : Nouvelles Technologies de l’Information et de la Communication. EFP : Établissement de Formation Professionnelle.') },
    { title: 'EFM — Les options (8 pts)', text: 'Citer les options de deuxième année de votre filière.',
      solution: ans('Full Stack, Mobile, Réalité virtuelle / réalité augmentée.') },
    { title: 'EFM — Conditions d’admission (8 pts)', text: 'Quelles sont les conditions d’admission à la filière Développement Digital ?' },
    { title: 'EFM — Niveaux de formation (8 pts)', text: 'Les niveaux de formation de l’OFPPT sont :',
      solution: ans('Technicien spécialisé, technicien, qualification et spécialisation.') },
    { title: 'EFM — Formation hybride (8 pts)', text: 'Que signifie une formation hybride ?',
      solution: ans('Une formation dont une partie se déroule en classe (présentiel) et une partie en ligne, à distance, sur les plateformes de l’OFPPT (OFPPT Academy, WebForce Life).') },
  ],
};
