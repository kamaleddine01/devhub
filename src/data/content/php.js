// Contenu de la matière « PHP ».
export default [
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'debutant', minutes: 15, date: '2026-11-17',
    title: 'Premiers pas en PHP',
    description: 'Le rôle du serveur, la balise PHP, echo, variables et concaténation.',
    content: [
      { p: 'PHP est exécuté sur le serveur : le navigateur ne reçoit jamais le code PHP, seulement le HTML qu’il produit.' },
      { code: '<?php\n$prenom = "Sara";\n$age = 19;\necho "Bonjour " . $prenom . " !";\necho "<p>Vous avez $age ans.</p>";\n?>', lang: 'php' },
      { list: ['Toute variable commence par $', 'Le point . concatène deux chaînes', 'Entre guillemets doubles, les variables sont remplacées par leur valeur', 'Chaque instruction se termine par un point-virgule'] },
      { def: ['Serveur local', 'XAMPP ou WAMP installent Apache, PHP et MySQL sur votre machine pour tester vos pages.'] },
    ],
  },
  {
    category: 'cours', kind: 'resume', chapter: 'ch2', level: 'debutant', minutes: 6, date: '2026-11-19',
    title: 'Fiche résumé : tableaux PHP',
    description: 'Tableaux indexés, associatifs et la boucle foreach.',
    content: [
      { code: '$notes = [12, 15, 9];\n$stagiaire = ["nom" => "Sara", "groupe" => "DEV101"];\n\nforeach ($stagiaire as $cle => $valeur) {\n    echo "$cle : $valeur<br>";\n}\n\ncount($notes);        // 3\narray_sum($notes);    // 36', lang: 'php' },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch3', level: 'intermediaire', minutes: 20, date: '2026-11-21',
    title: 'Récupérer les données d’un formulaire',
    description: '$_POST, isset, validation et protection contre le XSS.',
    content: [
      { code: '<form method="post" action="inscription.php">\n  <input name="nom" required>\n  <button>Envoyer</button>\n</form>', lang: 'html' },
      { code: '<?php\nif ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["nom"])) {\n    $nom = trim($_POST["nom"]);\n    if ($nom === "") {\n        echo "Le nom est obligatoire.";\n    } else {\n        echo "Bienvenue " . htmlspecialchars($nom);\n    }\n}\n?>', lang: 'php' },
      { note: 'Ne jamais afficher une donnée envoyée par l’utilisateur sans htmlspecialchars() : c’est la protection de base contre le XSS.' },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch4', level: 'intermediaire', minutes: 30, date: '2026-11-24', title: 'Sessions et cookies', description: 'session_start(), $_SESSION, setcookie et page de connexion.', file: null },
  {
    category: 'cours', kind: 'exemple', chapter: 'ch5', level: 'avance', minutes: 15, date: '2026-11-28',
    title: 'Connexion à MySQL avec PDO',
    description: 'Se connecter, exécuter une requête préparée et afficher les résultats.',
    content: [
      { code: '<?php\n$pdo = new PDO("mysql:host=localhost;dbname=ecole;charset=utf8mb4", "root", "");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n$sql = "SELECT nom, moyenne FROM stagiaire WHERE groupe = :groupe";\n$stmt = $pdo->prepare($sql);\n$stmt->execute(["groupe" => "DEV101"]);\n\nforeach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $s) {\n    echo htmlspecialchars($s["nom"]) . " : " . $s["moyenne"] . "<br>";\n}\n?>', lang: 'php' },
      { note: 'Les requêtes préparées séparent le code SQL des données : elles empêchent l’injection SQL.' },
    ],
  },
  { category: 'cours', kind: 'prof', chapter: 'ch5', level: 'avance', minutes: 45, date: '2026-11-30', title: 'TP — mini-blog PHP / MySQL', description: 'Cahier des charges et base de données fournis par le formateur.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch1', level: 'debutant', minutes: 10,
    title: 'Table de multiplication',
    description: 'Afficher la table de multiplication de 7 dans un tableau HTML généré avec une boucle for.',
    hints: ['Une boucle for de 1 à 10.', 'Générez une ligne <tr> par tour.'],
    solution: { lang: 'php', code: '<table>\n<?php for ($i = 1; $i <= 10; $i++): ?>\n  <tr><td>7 × <?= $i ?></td><td><?= 7 * $i ?></td></tr>\n<?php endfor; ?>\n</table>', explain: 'La syntaxe alternative for: … endfor; et <?= ?> rend le mélange PHP/HTML plus lisible.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch3', level: 'intermediaire', minutes: 25,
    title: 'Formulaire de contact sécurisé',
    description: 'Créer un formulaire nom / e-mail / message. Côté PHP : champs obligatoires, filter_var pour l’e-mail, messages d’erreur sous chaque champ et réaffichage des valeurs saisies.',
    hints: ['filter_var($email, FILTER_VALIDATE_EMAIL)', 'Stockez les erreurs dans un tableau $erreurs.'],
  },
  {
    category: 'exercices', type: 'tp', chapter: 'ch5', level: 'avance', minutes: 180,
    title: 'TP : CRUD des stagiaires',
    description: 'Lister, ajouter, modifier et supprimer des stagiaires dans une base MySQL avec PDO et des requêtes préparées.',
    hints: ['Une page par action, ou un paramètre ?action=…', 'Confirmez avant chaque suppression.'],
  },

  { category: 'examens', kind: 'blanc', title: 'Examen blanc interactif — PHP', description: '8 questions sur la syntaxe, les formulaires, les sessions et PDO.', year: 2026, duration: 12, points: 20, quiz: { count: 8 } },
  { category: 'examens', kind: 'efm', title: 'EFM Développement back-end PHP', description: 'Application web avec formulaire, sessions et base de données.', year: 2025, session: 'Session de juin', duration: 240, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'ancien', title: 'Contrôle continu — formulaires PHP', description: 'Traitement et validation d’un formulaire.', year: 2025, session: 'Semestre 2', duration: 90, points: 20, file: null, correction: null },
];
