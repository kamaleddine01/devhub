// Contenu de la matière « Sécurité informatique ».
export default [
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'debutant', minutes: 12, date: '2026-10-07',
    title: 'La triade CIA : confidentialité, intégrité, disponibilité',
    description: 'Les trois objectifs de toute politique de sécurité.',
    content: [
      { p: 'La sécurité informatique vise à protéger trois propriétés de l’information. On les appelle souvent la triade CIA (Confidentiality, Integrity, Availability).' },
      { def: ['Confidentialité', 'Seules les personnes autorisées peuvent lire l’information. Exemple : chiffrement, contrôle d’accès.'] },
      { def: ['Intégrité', 'L’information n’est pas modifiée sans autorisation. Exemple : signatures, sommes de contrôle.'] },
      { def: ['Disponibilité', 'L’information et les services restent accessibles. Exemple : sauvegardes, redondance.'] },
      { note: 'Face à chaque menace, demandez-vous laquelle des trois propriétés est attaquée.' },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch2', level: 'debutant', minutes: 30, date: '2026-10-14', title: 'Menaces et attaques courantes', description: 'Virus, rançongiciels, hameçonnage, ingénierie sociale, déni de service.', file: null },
  {
    category: 'cours', kind: 'resume', chapter: 'ch3', level: 'debutant', minutes: 5, date: '2026-10-19',
    title: 'Fiche résumé : 8 réflexes de cybersécurité',
    description: 'Les bonnes pratiques à appliquer dès aujourd’hui.',
    content: [
      { list: ['Un mot de passe différent par service, avec un gestionnaire', 'Activer la double authentification', 'Mettre à jour système et applications', 'Se méfier des liens reçus par message', 'Vérifier l’adresse exacte de l’expéditeur', 'Sauvegarder ses fichiers importants', 'Éviter les Wi-Fi publics pour les comptes sensibles', 'Verrouiller sa session en quittant le poste'] },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch4', level: 'intermediaire', minutes: 20, date: '2026-11-16',
    title: 'Injection SQL et XSS expliquées',
    description: 'Les deux failles web les plus connues, et comment s’en protéger.',
    content: [
      { h: 'Injection SQL' },
      { p: 'Elle apparaît quand une donnée saisie par l’utilisateur est collée directement dans une requête SQL.' },
      { code: '// Vulnérable : la saisie devient du code SQL\n$sql = "SELECT * FROM users WHERE login = \'" . $_POST["login"] . "\'";\n\n// Protégé : requête préparée\n$stmt = $pdo->prepare("SELECT * FROM users WHERE login = ?");\n$stmt->execute([$_POST["login"]]);', lang: 'php' },
      { h: 'XSS (Cross-Site Scripting)' },
      { p: 'Elle apparaît quand une page affiche un texte saisi par un utilisateur sans l’échapper : un script malveillant peut alors s’exécuter chez les autres visiteurs.' },
      { list: ['En PHP : htmlspecialchars() avant tout affichage', 'En JavaScript : textContent plutôt que innerHTML', 'Valider côté serveur, même si le navigateur valide déjà'] },
    ],
  },
  { category: 'cours', kind: 'prof', chapter: 'ch3', level: 'debutant', minutes: 20, date: '2026-10-21', title: 'Politique de mots de passe — support du formateur', description: 'Règles, gestionnaires et authentification à deux facteurs.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch2', level: 'debutant', minutes: 10,
    title: 'Repérer un e-mail d’hameçonnage',
    description: 'Lister au moins 5 indices qui montrent qu’un e-mail « Votre compte bancaire est bloqué, cliquez ici » est une tentative de phishing.',
    hints: ['Regardez l’expéditeur, le lien, le ton, les fautes.'],
    solution: { lang: 'text', code: '1. Adresse d’expéditeur qui ne correspond pas au domaine officiel\n2. Lien qui pointe vers un autre site (survoler avant de cliquer)\n3. Ton urgent ou menaçant\n4. Demande d’identifiants ou de code\n5. Fautes d’orthographe, logo approximatif\n6. Formule générique « Cher client »', explain: 'Une banque ne demande jamais vos identifiants par e-mail.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch3', level: 'debutant', minutes: 15,
    title: 'Classer des mots de passe',
    description: 'Classer du plus faible au plus robuste : « 123456 », « Ofppt2025 », « Marrakech!92 », « cheval-lampe-nuage-orange-7 ». Justifier.',
    hints: ['La longueur compte plus que la complexité.', 'Un mot du dictionnaire suivi d’une année est facile à deviner.'],
    solution: { lang: 'text', code: '1. 123456 — dans toutes les listes de mots de passe courants\n2. Ofppt2025 — mot connu + année : deviné rapidement\n3. Marrakech!92 — mieux, mais basé sur un mot courant\n4. cheval-lampe-nuage-orange-7 — long, aléatoire, facile à retenir', explain: 'Une phrase de passe longue composée de mots sans lien résiste mieux aux attaques qu’un mot court « complexe ».' },
  },
  {
    category: 'exercices', type: 'probleme', chapter: 'ch4', level: 'intermediaire', minutes: 30,
    title: 'Auditer un formulaire de connexion',
    description: 'À partir d’un code PHP de connexion fourni en séance, identifier les failles (injection SQL, mot de passe en clair, absence de limite de tentatives) et proposer une correction pour chacune.',
    hints: ['password_hash() et password_verify().', 'Requêtes préparées pour la recherche de l’utilisateur.'],
  },

  { category: 'examens', kind: 'blanc', title: 'Examen blanc interactif — Sécurité informatique', description: '8 questions : triade CIA, menaces, mots de passe et failles web.', year: 2026, duration: 12, points: 20, quiz: { count: 8 } },
  { category: 'examens', kind: 'efm', title: 'EFM Sécurité informatique', description: 'Questions de cours et étude de cas.', year: 2025, session: 'Session de juin', duration: 120, points: 40, file: null, correction: null },
];
