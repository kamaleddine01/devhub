import EXTRA from './quizzes-extra.js';
// Banque de questions QCM par matière.
// Format : { q, code?, options: [..], answer: index de la bonne option, explain }

export const QUIZ_BANK = {
  'metier-formation': [
    { q: 'Que signifie OFPPT ?', options: ['Office Français de la Promotion du Travail', 'Office de la Formation Professionnelle et de la Promotion du Travail', 'Organisation de la Formation Professionnelle et du Perfectionnement Technique', 'Office des Formations Pratiques et Professionnelles Techniques'], answer: 1, explain: 'Office de la Formation Professionnelle et de la Promotion du Travail.' },
    { q: 'Que signifie EFM ?', options: ['Examen de fin de mois', 'Évaluation de fin de module', 'Épreuve de formation modulaire', 'Examen final du métier'], answer: 1, explain: 'L’EFM est passé à la fin de chaque module ; le CC se passe pendant le module.' },
    { q: 'Une formation alternée se déroule…', options: ['100 % dans l’établissement', 'entièrement en ligne', 'en partie dans l’établissement et en partie en entreprise', 'uniquement le soir'], answer: 2, explain: 'Environ 50 % à l’établissement et 50 % en entreprise.' },
    { q: 'Quelle formule décrit une formation hybride ?', options: ['Une partie en classe et une partie en ligne', 'Une formation sans examen', 'Une formation en entreprise uniquement', 'Une formation de deux filières à la fois'], answer: 0, explain: 'La formation hybride combine le présentiel et la formation à distance (OFPPT Academy, WebForce Life).' },
    { q: 'Laquelle n’est pas une option de 2e année en Développement Digital ?', options: ['Full Stack', 'Mobile', 'Réalité virtuelle / augmentée', 'Réseaux et systèmes'], answer: 3, explain: 'Les trois options sont Full Stack, Mobile et Réalité virtuelle / augmentée.' },
    { q: 'Que signifie NTIC ?', options: ['Nouvelles Technologies de l’Information et de la Communication', 'Normes Techniques de l’Informatique et du Code', 'Nouveaux Techniciens en Informatique Certifiés', 'Numérique, Télécoms, Internet et Cloud'], answer: 0, explain: 'Nouvelles Technologies de l’Information et de la Communication.' },
    { q: 'Quel est l’avantage principal de la formation à distance ?', options: ['Plus d’échanges avec le formateur', 'La flexibilité et l’accessibilité', 'Un encadrement direct', 'L’absence d’évaluation'], answer: 1, explain: 'Elle est flexible et accessible, mais offre moins d’échanges que le présentiel.' },
    { q: 'Laquelle de ces tâches fait partie du métier de développeur digital ?', options: ['Réparer le réseau électrique', 'Analyser les besoins du client', 'Gérer la paie des employés', 'Installer les câbles téléphoniques'], answer: 1, explain: 'Le développeur analyse les besoins, conçoit, programme, teste, déploie et maintient les applications.' },
  ],

  algorithmique: [
    { q: 'Que vaut x après : x ← 5 ; x ← x * 2 ; x ← x - 3 ?', options: ['5', '7', '10', '13'], answer: 1, explain: 'x vaut 5, puis 10, puis 10 - 3 = 7.' },
    { q: 'Quelle boucle s’exécute toujours au moins une fois ?', options: ['Pour', 'TantQue', 'Répéter… Jusqu’à', 'Aucune'], answer: 2, explain: 'Répéter teste la condition après le bloc : celui-ci est donc exécuté au moins une fois.' },
    { q: 'Que vaut 17 MOD 5 ?', options: ['3', '2', '3.4', '12'], answer: 1, explain: '17 = 5 × 3 + 2 : le reste est 2.' },
    { q: 'Combien de fois « Bonjour » est-il affiché ?', code: 'Pour i ← 1 à 10 Pas 3 Faire\n   Écrire("Bonjour")\nFinPour', options: ['3', '4', '10', '9'], answer: 1, explain: 'i prend les valeurs 1, 4, 7 et 10 : quatre passages.' },
    { q: 'Quelle expression est vraie si n est compris entre 10 et 20 inclus ?', options: ['n > 10 ET n < 20', 'n >= 10 OU n <= 20', 'n >= 10 ET n <= 20', 'NON(n < 10)'], answer: 2, explain: 'Il faut les deux conditions à la fois (ET), avec des bornes incluses (>= et <=).' },
    { q: 'Pour trouver le maximum d’un tableau, on initialise max avec…', options: ['0', 'le premier élément du tableau', '-1', 'la taille du tableau'], answer: 1, explain: 'Avec 0, un tableau de nombres tous négatifs donnerait un résultat faux.' },
    { q: 'Quelle est la différence entre une procédure et une fonction ?', options: ['Aucune', 'La fonction retourne une valeur', 'La procédure est plus rapide', 'La fonction ne prend pas de paramètres'], answer: 1, explain: 'Une fonction renvoie un résultat utilisable dans une expression ; une procédure exécute des actions.' },
    { q: 'Quel est l’affichage ?', code: 'a ← 3\nb ← 8\na ← b\nb ← a\nÉcrire(a, b)', options: ['8 3', '3 8', '8 8', '3 3'], answer: 2, explain: 'Après a ← b, a vaut 8 ; b ← a remet 8 dans b. Pour échanger, il faut une variable temporaire.' },
    { q: 'La recherche dichotomique nécessite un tableau…', options: ['de taille paire', 'trié', 'sans doublons', 'd’entiers positifs'], answer: 1, explain: 'On élimine une moitié à chaque étape : ce n’est possible que si le tableau est trié.' },
    { q: 'Quel type convient pour stocker la réponse à « Êtes-vous admis ? »', options: ['Entier', 'Chaîne', 'Booléen', 'Réel'], answer: 2, explain: 'Deux valeurs possibles, Vrai ou Faux : c’est un booléen.' },
    { q: 'Combien de comparaisons au maximum pour une recherche séquentielle dans un tableau de 50 éléments ?', options: ['6', '25', '50', '2 500'], answer: 2, explain: 'Dans le pire cas, on parcourt tout le tableau : 50 comparaisons.' },
  ],

  python: [
    { q: 'Quel est le type de la variable x ?', code: 'x = input("Âge : ")', options: ['int', 'float', 'str', 'Cela dépend de la saisie'], answer: 2, explain: 'input() renvoie toujours une chaîne de caractères. Il faut int() pour convertir.' },
    { q: 'Que vaut "OFPPT"[1:3] ?', options: ['"OF"', '"FP"', '"FPP"', '"FPPT"'], answer: 1, explain: 'La tranche [1:3] prend les indices 1 et 2 (la borne de fin est exclue) : "F" et "P".' },
    { q: 'Que vaut len([1, [2, 3], 4]) ?', options: ['3', '4', '2', 'Erreur'], answer: 0, explain: 'La liste contient trois éléments : 1, la sous-liste [2, 3] et 4.' },
    { q: 'Quel est l’affichage ?', code: 'for i in range(2, 10, 3):\n    print(i, end=" ")', options: ['2 5 8', '2 5 8 11', '3 6 9', '2 3 4 5 6 7 8 9'], answer: 0, explain: 'range(2, 10, 3) part de 2, avance de 3 et s’arrête avant 10.' },
    { q: 'Que vaut 7 // 2 ?', options: ['3.5', '3', '4', '1'], answer: 1, explain: '// est la division entière : elle renvoie le quotient sans la partie décimale.' },
    { q: 'Quelle méthode ajoute un élément à la fin d’une liste ?', options: ['add()', 'insert()', 'append()', 'push()'], answer: 2, explain: 'append() ajoute en fin de liste. push() n’existe pas en Python ; add() concerne les ensembles.' },
    { q: 'Que vaut d.get("age", 0) si "age" n’est pas une clé de d ?', options: ['None', 'Une erreur KeyError', '0', '"age"'], answer: 2, explain: 'get() renvoie la valeur par défaut fournie au lieu de lever une erreur.' },
    { q: 'Quel est l’affichage ?', code: 's = "python"\ns.upper()\nprint(s)', options: ['PYTHON', 'python', 'Python', 'Erreur'], answer: 1, explain: 'Les chaînes sont immuables : upper() renvoie une nouvelle chaîne, s n’est pas modifiée.' },
    { q: 'Quel mot-clé permet de gérer une exception ?', options: ['catch', 'except', 'error', 'rescue'], answer: 1, explain: 'En Python, on écrit try: … except TypeErreur: …' },
    { q: 'Que renvoie une fonction sans instruction return ?', options: ['0', 'False', 'None', '""'], answer: 2, explain: 'Sans return explicite, une fonction Python renvoie None.' },
    { q: 'Lequel de ces objets n’est PAS modifiable ?', options: ['list', 'dict', 'set', 'tuple'], answer: 3, explain: 'Un tuple est immuable : on ne peut ni ajouter ni modifier ses éléments.' },
    { q: 'Quel est l’affichage ?', code: 'notes = [12, 15, 9]\nprint(sorted(notes, reverse=True)[0])', options: ['9', '12', '15', '[15, 12, 9]'], answer: 2, explain: 'La liste triée en ordre décroissant est [15, 12, 9] ; l’élément d’indice 0 est 15.' },
    { q: 'Comment écrire « pour chaque clé et valeur du dictionnaire d » ?', options: ['for k, v in d:', 'for k, v in d.items():', 'for k, v in d.keys():', 'for (k, v) of d:'], answer: 1, explain: 'items() renvoie les paires (clé, valeur).' },
  ],

  'html-css': [
    { q: 'Quelle balise contient le titre affiché dans l’onglet du navigateur ?', options: ['<h1>', '<header>', '<title>', '<head>'], answer: 2, explain: '<title>, placée dans <head>, définit le titre de l’onglet.' },
    { q: 'Quel attribut décrit une image pour les lecteurs d’écran ?', options: ['title', 'alt', 'src', 'name'], answer: 1, explain: 'alt fournit un texte alternatif, indispensable à l’accessibilité.' },
    { q: 'Quelle balise crée une liste numérotée ?', options: ['<ul>', '<ol>', '<li>', '<dl>'], answer: 1, explain: '<ol> = ordered list (numérotée) ; <ul> = liste à puces.' },
    { q: 'Comment relier un label à un champ ?', options: ['label name = input name', 'label for = input id', 'label id = input for', 'Ce n’est pas possible'], answer: 1, explain: 'L’attribut for du label reprend l’id du champ.' },
    { q: 'Quelle balise doit apparaître une seule fois par page ?', options: ['<section>', '<article>', '<main>', '<div>'], answer: 2, explain: '<main> désigne le contenu principal et doit être unique.' },
    { q: 'Quel attribut fusionne deux cellules verticalement ?', options: ['colspan', 'rowspan', 'merge', 'span'], answer: 1, explain: 'rowspan fusionne sur plusieurs lignes, colspan sur plusieurs colonnes.' },
    { q: 'Quel type d’input affiche un sélecteur de date ?', options: ['type="calendar"', 'type="datetime"', 'type="date"', 'type="day"'], answer: 2, explain: 'type="date" est le type HTML5 standard.' },
    { q: 'Comment ouvrir un lien dans un nouvel onglet ?', options: ['target="_new"', 'target="_blank"', 'new="true"', 'href="_blank"'], answer: 1, explain: 'target="_blank" ouvre un nouvel onglet. Ajoutez rel="noopener" par sécurité.' },
    { q: 'Quelle balise est sémantique ?', options: ['<div>', '<span>', '<nav>', '<b>'], answer: 2, explain: '<nav> indique un bloc de navigation ; div et span n’ont aucun sens particulier.' },

    { q: 'Quelle propriété ajoute de l’espace à l’intérieur de la bordure ?', options: ['margin', 'padding', 'gap', 'spacing'], answer: 1, explain: 'padding = marge intérieure ; margin = marge extérieure.' },
    { q: 'Quel sélecteur cible l’élément d’id « menu » ?', options: ['.menu', '#menu', 'menu', '*menu'], answer: 1, explain: '# pour un id, . pour une classe.' },
    { q: 'Quelle règle est la plus spécifique ?', options: ['p { }', '.texte { }', '#intro { }', 'body p { }'], answer: 2, explain: 'Un sélecteur d’id est plus spécifique qu’une classe, elle-même plus spécifique qu’un élément.' },
    { q: 'Avec display:flex, quelle propriété aligne sur l’axe principal ?', options: ['align-items', 'justify-content', 'align-content', 'flex-align'], answer: 1, explain: 'justify-content agit sur l’axe principal, align-items sur l’axe secondaire.' },
    { q: 'Que fait box-sizing: border-box ?', options: ['Ajoute une bordure', 'Inclut padding et bordure dans width', 'Supprime les marges', 'Arrondit les coins'], answer: 1, explain: 'La largeur déclarée inclut alors padding et bordure.' },
    { q: 'Quelle unité est relative à la taille de police de l’élément racine ?', options: ['em', 'rem', 'px', 'vh'], answer: 1, explain: 'rem = root em, relatif à la taille de police de <html>.' },
    { q: 'Que signifie grid-template-columns: 1fr 2fr ?', options: ['Deux colonnes de 1px et 2px', 'La 2e colonne est deux fois plus large', 'Deux lignes', 'Une colonne fixe'], answer: 1, explain: 'fr répartit l’espace disponible en fractions : 1/3 et 2/3.' },
    { q: 'Quelle media query cible les écrans d’au moins 768px ?', options: ['@media (max-width: 768px)', '@media (min-width: 768px)', '@media screen = 768px', '@screen 768'], answer: 1, explain: 'min-width s’applique à partir de cette largeur : c’est l’approche mobile first.' },
    { q: 'Quelle propriété rend un élément invisible tout en gardant sa place ?', options: ['display: none', 'visibility: hidden', 'opacity: 1', 'hidden: true'], answer: 1, explain: 'visibility: hidden cache l’élément mais conserve son espace ; display: none le retire du flux.' },
  ],

  javascript: [
    { q: 'Quelle déclaration empêche la réaffectation ?', options: ['var', 'let', 'const', 'static'], answer: 2, explain: 'const empêche de réaffecter la variable (le contenu d’un objet reste modifiable).' },
    { q: 'Que vaut typeof null ?', options: ['"null"', '"undefined"', '"object"', '"number"'], answer: 2, explain: 'C’est une bizarrerie historique de JavaScript : typeof null renvoie "object".' },
    { q: 'Que vaut "5" + 3 ?', options: ['8', '"53"', '"8"', 'NaN'], answer: 1, explain: 'Avec une chaîne, + concatène : le résultat est la chaîne "53".' },
    { q: 'Que vaut "5" === 5 ?', options: ['true', 'false', 'undefined', 'Erreur'], answer: 1, explain: '=== compare la valeur ET le type : une chaîne n’est pas un nombre.' },
    { q: 'Quelle méthode renvoie un nouveau tableau contenant uniquement les éléments qui passent un test ?', options: ['map', 'filter', 'forEach', 'find'], answer: 1, explain: 'filter garde les éléments pour lesquels la fonction renvoie true.' },
    { q: 'Comment sélectionner le premier élément de classe « carte » ?', options: ['document.getElement(".carte")', 'document.querySelector(".carte")', 'document.querySelectorAll("carte")', 'document.class("carte")'], answer: 1, explain: 'querySelector accepte un sélecteur CSS et renvoie le premier élément correspondant.' },
    { q: 'Quel événement se déclenche à chaque frappe dans un champ ?', options: ['change', 'input', 'submit', 'keyclick'], answer: 1, explain: 'input est déclenché à chaque modification ; change seulement à la perte du focus.' },
    { q: 'Que renvoie fetch() ?', options: ['Les données JSON', 'Une promesse', 'Un tableau', 'Une chaîne'], answer: 1, explain: 'fetch renvoie une promesse qu’on attend avec await ou .then().' },
    { q: 'Que vaut [1, 2, 3].map(x => x * 2) ?', options: ['[1, 2, 3]', '[2, 4, 6]', '12', '[1, 4, 9]'], answer: 1, explain: 'map applique la fonction à chaque élément et renvoie un nouveau tableau.' },
  ],

  poo: [
    { q: 'Comment appelle-t-on une instance d’une classe ?', options: ['Une méthode', 'Un objet', 'Un attribut', 'Un module'], answer: 1, explain: 'Un objet est une instance concrète créée à partir d’une classe.' },
    { q: 'En Python, quelle méthode est appelée à la création d’un objet ?', options: ['__new__ uniquement', '__init__', '__create__', 'constructor'], answer: 1, explain: '__init__ initialise les attributs du nouvel objet.' },
    { q: 'Que désigne self ?', options: ['La classe', 'L’objet courant', 'La classe mère', 'Un mot-clé réservé obligatoire'], answer: 1, explain: 'self référence l’instance sur laquelle la méthode est appelée.' },
    { q: 'Quel principe consiste à cacher les détails internes d’un objet ?', options: ['Héritage', 'Polymorphisme', 'Encapsulation', 'Composition'], answer: 2, explain: 'L’encapsulation protège l’état interne et n’expose que des méthodes contrôlées.' },
    { q: 'Comment déclarer que Chien hérite d’Animal ?', options: ['class Chien extends Animal:', 'class Chien(Animal):', 'class Chien inherits Animal:', 'class Animal(Chien):'], answer: 1, explain: 'En Python, la classe mère est indiquée entre parenthèses.' },
    { q: 'À quoi sert super() ?', options: ['Créer une classe abstraite', 'Appeler une méthode de la classe mère', 'Rendre un attribut privé', 'Supprimer un objet'], answer: 1, explain: 'super() donne accès aux méthodes de la classe parente, par exemple super().__init__().' },
    { q: 'Le polymorphisme, c’est…', options: ['Une classe avec plusieurs constructeurs', 'Une même méthode qui se comporte différemment selon l’objet', 'Plusieurs objets d’une même classe', 'Une classe sans attributs'], answer: 1, explain: 'Exemple : aire() n’a pas le même calcul pour un Cercle et un Rectangle.' },
    { q: 'Que signifie un attribut nommé __solde en Python ?', options: ['Il est public', 'Il est « privé » (name mangling)', 'Il est statique', 'Il est constant'], answer: 1, explain: 'Le double underscore déclenche le name mangling, ce qui rend l’accès direct difficile depuis l’extérieur.' },
  ],

  'bases-de-donnees': [
    { q: 'Quelle clause filtre les lignes ?', options: ['ORDER BY', 'WHERE', 'GROUP BY', 'SELECT'], answer: 1, explain: 'WHERE filtre les lignes avant tout regroupement.' },
    { q: 'Comment tester une valeur absente ?', options: ['= NULL', '== NULL', 'IS NULL', 'NULL()'], answer: 2, explain: 'NULL n’est égal à rien, pas même à NULL : on utilise IS NULL.' },
    { q: 'Quelle jointure garde toutes les lignes de la table de gauche ?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'], answer: 1, explain: 'LEFT JOIN conserve toutes les lignes de gauche, avec NULL quand il n’y a pas de correspondance.' },
    { q: 'Quelle clause filtre les résultats d’un GROUP BY ?', options: ['WHERE', 'HAVING', 'FILTER', 'LIMIT'], answer: 1, explain: 'HAVING s’applique aux groupes, après l’agrégation.' },
    { q: 'Que fait COUNT(*) ?', options: ['Additionne les valeurs', 'Compte les lignes', 'Compte les colonnes', 'Compte les valeurs distinctes'], answer: 1, explain: 'COUNT(*) compte toutes les lignes, y compris celles contenant des NULL.' },
    { q: 'Que trouve LIKE \'M%\' ?', options: ['Les valeurs égales à M%', 'Les valeurs qui commencent par M', 'Les valeurs qui finissent par M', 'Les valeurs contenant %'], answer: 1, explain: '% remplace n’importe quelle suite de caractères.' },
    { q: 'Quel ordre de mots-clés est correct ?', options: ['SELECT … WHERE … FROM', 'SELECT … FROM … WHERE … ORDER BY', 'FROM … SELECT … WHERE', 'SELECT … ORDER BY … WHERE'], answer: 1, explain: 'L’ordre d’écriture est SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.' },
    { q: 'Une clé étrangère sert à…', options: ['Identifier une ligne de façon unique', 'Référencer la clé primaire d’une autre table', 'Accélérer les requêtes', 'Chiffrer une colonne'], answer: 1, explain: 'Elle matérialise le lien entre deux tables et garantit l’intégrité référentielle.' },
    { q: 'Quelle commande supprime toutes les lignes en gardant la table ?', options: ['DROP TABLE', 'DELETE FROM t', 'REMOVE t', 'ERASE t'], answer: 1, explain: 'DELETE sans WHERE vide la table ; DROP supprime la table elle-même.' },
  ],

  'culture-numerique': [
    { q: 'Que fait un serveur DNS ?', options: ['Il héberge les sites', 'Il traduit un nom de domaine en adresse IP', 'Il chiffre les données', 'Il bloque les virus'], answer: 1, explain: 'Le DNS est l’annuaire d’Internet.' },
    { q: 'Quelle mémoire est effacée à l’extinction de l’ordinateur ?', options: ['Le disque SSD', 'La RAM', 'La ROM', 'La clé USB'], answer: 1, explain: 'La RAM est une mémoire volatile.' },
    { q: 'Combien de bits dans un octet ?', options: ['4', '8', '16', '1 024'], answer: 1, explain: 'Un octet = 8 bits.' },
    { q: 'Quelle loi marocaine encadre la protection des données personnelles ?', options: ['Loi 09-08', 'Loi 05-20', 'Loi 31-08', 'Loi 53-05'], answer: 0, explain: 'La loi 09-08 encadre le traitement des données personnelles ; elle est contrôlée par la CNDP.' },
    { q: 'Quelle adresse IP est une adresse privée ?', options: ['8.8.8.8', '192.168.1.10', '142.250.0.1', '1.1.1.1'], answer: 1, explain: 'La plage 192.168.0.0/16 est réservée aux réseaux locaux.' },
    { q: 'Quel est le rôle d’un système d’exploitation ?', options: ['Naviguer sur Internet', 'Gérer le matériel et les programmes', 'Créer des sites web', 'Stocker les mots de passe'], answer: 1, explain: 'Windows, Linux ou macOS font le lien entre le matériel et les applications.' },
    { q: 'Que signifie « stocker dans le cloud » ?', options: ['Sur une clé USB', 'Sur des serveurs accessibles via Internet', 'Dans la RAM', 'Sur un CD'], answer: 1, explain: 'Les fichiers sont conservés sur les serveurs d’un fournisseur et accessibles depuis n’importe quel appareil connecté.' },
  ],

  'securite-informatique': [
    { q: 'Que signifie le « I » de la triade CIA ?', options: ['Identification', 'Intégrité', 'Information', 'Internet'], answer: 1, explain: 'Confidentialité, Intégrité, Disponibilité (Availability).' },
    { q: 'L’hameçonnage (phishing) consiste à…', options: ['Saturer un serveur', 'Usurper l’identité d’un organisme pour voler des informations', 'Chiffrer les fichiers d’un ordinateur', 'Copier un logiciel'], answer: 1, explain: 'Le phishing imite un expéditeur de confiance pour obtenir identifiants ou paiements.' },
    { q: 'Qu’est-ce que la double authentification ?', options: ['Deux mots de passe identiques', 'Un mot de passe + un second facteur (code, application)', 'Se connecter deux fois', 'Un compte partagé'], answer: 1, explain: 'Même si le mot de passe fuit, l’attaquant n’a pas le second facteur.' },
    { q: 'Que signifie le « S » de HTTPS ?', options: ['Speed', 'Secure', 'Server', 'Simple'], answer: 1, explain: 'HTTPS chiffre les échanges entre le navigateur et le serveur.' },
    { q: 'Un rançongiciel (ransomware)…', options: ['Affiche des publicités', 'Chiffre vos fichiers et exige une rançon', 'Accélère l’ordinateur', 'Supprime les virus'], answer: 1, explain: 'Des sauvegardes régulières et hors ligne sont la meilleure parade.' },
    { q: 'Quelle est la meilleure protection contre l’injection SQL ?', options: ['Cacher les erreurs', 'Les requêtes préparées', 'Un mot de passe long', 'Le HTTPS'], answer: 1, explain: 'Les requêtes préparées séparent le code SQL des données saisies.' },
    { q: 'Une faille XSS permet à un attaquant de…', options: ['Lire directement la base de données', 'Exécuter un script dans le navigateur des autres visiteurs', 'Éteindre le serveur', 'Deviner un mot de passe'], answer: 1, explain: 'On s’en protège en échappant toute donnée affichée (htmlspecialchars, textContent).' },
    { q: 'Quel mot de passe est le plus robuste ?', options: ['Ofppt2025', 'P@ssw0rd', 'cheval-lampe-nuage-orange-7', 'azerty123'], answer: 2, explain: 'La longueur et le caractère aléatoire comptent plus que les substitutions prévisibles.' },
  ],

  php: [
    { q: 'Par quel caractère commence une variable PHP ?', options: ['@', '#', '$', '&'], answer: 2, explain: 'Toutes les variables PHP commencent par $, par exemple $nom.' },
    { q: 'Quel opérateur concatène deux chaînes en PHP ?', options: ['+', '.', '&', ','], answer: 1, explain: 'Le point concatène : "Bonjour " . $nom.' },
    { q: 'Quelle superglobale contient les données d’un formulaire envoyé en method="post" ?', options: ['$_GET', '$_POST', '$_FORM', '$_REQUEST_POST'], answer: 1, explain: '$_POST contient les champs envoyés en POST, indexés par leur attribut name.' },
    { q: 'Quelle fonction protège l’affichage d’une saisie contre le XSS ?', options: ['strip()', 'htmlspecialchars()', 'trim()', 'echo_safe()'], answer: 1, explain: 'htmlspecialchars() transforme < et > en entités HTML inoffensives.' },
    { q: 'Quelle fonction faut-il appeler avant d’utiliser $_SESSION ?', options: ['session_open()', 'start_session()', 'session_start()', 'session_init()'], answer: 2, explain: 'session_start() démarre ou reprend la session du visiteur.' },
    { q: 'Qu’affiche echo 5 . 5; ?', options: ['10', '55', '5.5', 'Une erreur'], answer: 1, explain: 'Avec le point, les nombres sont convertis en chaînes puis concaténés : "55".' },
    { q: 'Pourquoi utiliser $pdo->prepare() ?', options: ['Pour accélérer l’affichage', 'Pour se protéger de l’injection SQL', 'Pour créer la base', 'Pour fermer la connexion'], answer: 1, explain: 'Les requêtes préparées envoient les données séparément du code SQL.' },
    { q: 'Quelle boucle parcourt facilement un tableau associatif ?', options: ['for', 'while', 'foreach', 'repeat'], answer: 2, explain: 'foreach ($tableau as $cle => $valeur) donne accès à chaque paire.' },
  ],
};

// Questions supplémentaires (au moins 30 par matière)
for (const [k, extra] of Object.entries(EXTRA)) QUIZ_BANK[k] = [...(QUIZ_BANK[k] || []), ...extra];

// M102 : les questions d'algorithmique et de Python forment une seule banque
QUIZ_BANK.algorithmique = [...QUIZ_BANK.algorithmique, ...QUIZ_BANK.python];
delete QUIZ_BANK.python;

export const QUIZ_SUBJECTS = Object.keys(QUIZ_BANK);
