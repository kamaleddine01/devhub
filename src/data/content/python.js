// Contenu de la matière « Python ».
export default [

  /* ── Cours & Documentations ── */
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'debutant', minutes: 15, date: '2026-10-01',
    title: 'Premiers pas : variables, input et print',
    description: 'Écrire son premier programme interactif en Python.',
    content: [
      { p: 'En Python, une variable n’a pas besoin d’être déclarée : elle est créée au moment de l’affectation, avec le signe =.' },
      { code: 'nom = input("Votre prénom : ")\nage = int(input("Votre âge : "))\nprint(f"Bonjour {nom}, dans 5 ans vous aurez {age + 5} ans.")', lang: 'python' },
      { h: 'À retenir' },
      { list: ['input() renvoie toujours une chaîne (str)', 'int() et float() convertissent une chaîne en nombre', 'Les f-strings f"…{variable}…" insèrent des valeurs dans le texte'] },
      { note: 'Erreur fréquente : age + 5 sans int() provoque TypeError, car on additionne une chaîne et un entier.' },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch2', level: 'debutant', minutes: 45, date: '2026-10-08', title: 'Cours complet : conditions et boucles en Python', description: 'if/elif/else, for, while, range, break et continue.', file: null },
  {
    category: 'cours', kind: 'resume', chapter: 'ch2', level: 'debutant', minutes: 6, date: '2026-10-09',
    title: 'Fiche résumé : range() et les boucles',
    description: 'Les trois formes de range() et les mots-clés break / continue.',
    content: [
      { code: 'range(5)          # 0, 1, 2, 3, 4\nrange(2, 6)       # 2, 3, 4, 5\nrange(10, 0, -3)  # 10, 7, 4, 1', lang: 'python' },
      { list: ['for : parcourir une séquence ou un nombre de tours connu', 'while : répéter tant qu’une condition est vraie', 'break : sortir immédiatement de la boucle', 'continue : passer directement au tour suivant'] },
    ],
  },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch3', level: 'debutant', minutes: 25, date: '2026-10-14',
    title: 'Les chaînes de caractères',
    description: 'Indices, tranches, méthodes utiles et parcours d’une chaîne.',
    content: [
      { h: 'Indices et tranches' },
      { code: 'mot = "OFPPT"\nprint(mot[0])      # O\nprint(mot[-1])     # T\nprint(mot[1:4])    # FPP\nprint(len(mot))    # 5', lang: 'python' },
      { h: 'Méthodes indispensables' },
      { code: 's = "  Développement Digital  "\ns.strip()          # retire les espaces aux extrémités\ns.upper()          # MAJUSCULES\ns.lower()          # minuscules\ns.replace("Digital", "Web")\ns.split()          # ["Développement", "Digital"]\n"-".join(["a", "b", "c"])  # "a-b-c"', lang: 'python' },
      { h: 'Parcourir une chaîne' },
      { code: 'voyelles = 0\nfor c in "programmation":\n    if c in "aeiouy":\n        voyelles += 1\nprint(voyelles)  # 5', lang: 'python' },
      { note: 'Les chaînes sont immuables : s.upper() ne modifie pas s, elle renvoie une nouvelle chaîne.' },
    ],
  },
  {
    category: 'cours', kind: 'resume', chapter: 'ch4', level: 'debutant', minutes: 8, date: '2026-10-28',
    title: 'Fiche résumé : list, tuple, dict, set',
    description: 'Les quatre collections Python comparées en une page.',
    content: [
      { list: ['list [1, 2, 3] — ordonnée, modifiable, doublons autorisés', 'tuple (1, 2, 3) — ordonné, non modifiable', 'dict {"nom": "Sara"} — paires clé → valeur', 'set {1, 2, 3} — sans ordre, sans doublons'] },
      { code: 'notes = [12, 15, 9]\nnotes.append(17)\nnotes.sort()             # [9, 12, 15, 17]\n\nstagiaire = {"nom": "Sara", "groupe": "DEV101"}\nstagiaire["note"] = 16\nfor cle, valeur in stagiaire.items():\n    print(cle, "→", valeur)', lang: 'python' },
    ],
  },
  {
    category: 'cours', kind: 'exemple', chapter: 'ch5', level: 'intermediaire', minutes: 10, date: '2026-11-06',
    title: 'Fonctions avec paramètres par défaut',
    description: 'Définir, documenter et réutiliser des fonctions propres.',
    content: [
      { code: 'def moyenne(notes, arrondi=2):\n    """Renvoie la moyenne d\'une liste de notes."""\n    if not notes:\n        return 0\n    return round(sum(notes) / len(notes), arrondi)\n\n\ndef mention(m):\n    if m >= 16: return "Très bien"\n    if m >= 14: return "Bien"\n    if m >= 12: return "Assez bien"\n    if m >= 10: return "Passable"\n    return "Ajourné"\n\n\nm = moyenne([14, 11.5, 17])\nprint(m, mention(m))   # 14.17 Bien', lang: 'python' },
      { note: 'Une fonction fait une seule chose. moyenne() calcule, mention() interprète : c’est plus facile à tester.' },
    ],
  },
  { category: 'cours', kind: 'prof', chapter: 'ch5', level: 'intermediaire', minutes: 30, date: '2026-11-07', title: 'TP noté — fonctions et modules', description: 'Sujet du TP et grille d’évaluation du formateur.', file: null },
  { category: 'cours', kind: 'pdf', chapter: 'ch6', level: 'intermediaire', minutes: 40, date: '2026-11-20', title: 'Fichiers texte, CSV et exceptions', description: 'open(), with, try/except et lecture de fichiers CSV.', file: null },

  /* ── Applications & Exercices ── */
  {
    category: 'exercices', type: 'application', chapter: 'ch2', level: 'debutant', minutes: 10,
    title: 'Moyenne et mention',
    description: 'Demander trois notes, afficher la moyenne arrondie à 2 décimales et la mention correspondante.',
    hints: ['float(input()) pour lire une note décimale.', 'round(valeur, 2) pour arrondir.'],
    solution: { lang: 'python', code: 'notes = [float(input(f"Note {i} : ")) for i in range(1, 4)]\nm = round(sum(notes) / len(notes), 2)\n\nif m >= 16:\n    mention = "Très bien"\nelif m >= 14:\n    mention = "Bien"\nelif m >= 12:\n    mention = "Assez bien"\nelif m >= 10:\n    mention = "Passable"\nelse:\n    mention = "Ajourné"\n\nprint(f"Moyenne : {m} — {mention}")', explain: 'La compréhension de liste lit les trois notes en une ligne ; la chaîne elif s’arrête à la première condition vraie.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch3', level: 'debutant', minutes: 15,
    title: 'Palindrome',
    description: 'Écrire une fonction est_palindrome(texte) qui ignore la casse et les espaces. Exemple : « Esope reste ici et se repose » → True.',
    hints: ['Nettoyez la chaîne avec lower() et replace().', 'Une tranche [::-1] renverse une chaîne.'],
    solution: { lang: 'python', code: 'def est_palindrome(texte):\n    propre = texte.lower().replace(" ", "")\n    return propre == propre[::-1]\n\nprint(est_palindrome("Esope reste ici et se repose"))  # True\nprint(est_palindrome("OFPPT"))                         # False', explain: 'On compare la chaîne nettoyée avec son inverse.' },
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch3', level: 'intermediaire', minutes: 20,
    title: 'Validation d’un mot de passe',
    description: 'Un mot de passe est valide s’il contient au moins 8 caractères, une majuscule, une minuscule et un chiffre. Écrire la fonction de validation.',
    hints: ['any(c.isupper() for c in mdp)', 'Testez chaque règle séparément.'],
    solution: {"lang": "python", "code": "def est_valide(mdp):\n    if len(mdp) < 8:\n        return False\n    a_maj = a_min = a_chiffre = False\n    for c in mdp:\n        if c.isupper():\n            a_maj = True\n        elif c.islower():\n            a_min = True\n        elif c.isdigit():\n            a_chiffre = True\n    return a_maj and a_min and a_chiffre\n\nprint(est_valide(\"Ofppt2026\"))  # True\nprint(est_valide(\"ofppt2026\"))  # False : pas de majuscule\nprint(est_valide(\"Ofppt\"))      # False : moins de 8 caractères\nprint(est_valide(\"OfpptDigital\"))  # False : pas de chiffre", "explain": "Un booléen par règle, mis à True dès qu’on rencontre le bon type de caractère. La longueur est testée en premier : si elle est insuffisante, inutile de parcourir le mot. Version courte : any(c.isupper() for c in mdp), etc."},
  },
  {
    category: 'exercices', type: 'application', chapter: 'ch4', level: 'intermediaire', minutes: 20,
    title: 'Compter les occurrences des mots',
    description: 'À partir d’un texte, construire un dictionnaire mot → nombre d’apparitions puis afficher les 3 mots les plus fréquents.',
    hints: ['split() découpe le texte en mots.', 'sorted(d.items(), key=lambda x: x[1], reverse=True)'],
    solution: { lang: 'python', code: 'texte = "le code est le code et le test est le test"\ncompteur = {}\nfor mot in texte.lower().split():\n    compteur[mot] = compteur.get(mot, 0) + 1\n\ntop = sorted(compteur.items(), key=lambda x: x[1], reverse=True)[:3]\nfor mot, n in top:\n    print(mot, n)', explain: 'dict.get(cle, 0) renvoie 0 si le mot n’existe pas encore, ce qui évite un KeyError.' },
  },
  {
    category: 'exercices', type: 'probleme', chapter: 'ch5', level: 'avance', minutes: 60,
    title: 'Jeu du nombre mystère',
    description: 'L’ordinateur choisit un nombre entre 1 et 100. Le joueur a 7 essais, avec les indices « plus grand » / « plus petit ». Ajouter un score et la possibilité de rejouer.',
    hints: ['import random puis random.randint(1, 100).', 'Une boucle while avec un compteur d’essais.'],
    solution: {"lang": "python", "code": "import random\n\nMAX_ESSAIS = 7\nscore_total = 0\nrejouer = \"o\"\n\nwhile rejouer == \"o\":\n    secret = random.randint(1, 100)\n    essais = 0\n    trouve = False\n    while essais < MAX_ESSAIS and not trouve:\n        x = int(input(f\"Essai {essais + 1}/{MAX_ESSAIS} : \"))\n        essais += 1\n        if x < secret:\n            print(\"Plus grand\")\n        elif x > secret:\n            print(\"Plus petit\")\n        else:\n            trouve = True\n\n    if trouve:\n        points = (MAX_ESSAIS - essais + 1) * 10\n        score_total += points\n        print(f\"Bravo ! Trouvé en {essais} essais : +{points} points\")\n    else:\n        print(\"Perdu ! Le nombre était\", secret)\n    print(\"Score total :\", score_total)\n    rejouer = input(\"Rejouer ? (o/n) : \").lower()\n\nprint(\"Merci d'avoir joué ! Score final :\", score_total)", "explain": "Deux boucles : la boucle intérieure gère une partie (7 essais au maximum), la boucle extérieure permet de rejouer. Le score récompense la rapidité : trouver au 1er essai rapporte 70 points, au 7e essai 10 points. Avec la stratégie « couper en deux » (50, 25…), on trouve toujours en 7 essais."},
  },
  {
    category: 'exercices', type: 'tp', chapter: 'ch6', level: 'avance', minutes: 180,
    title: 'TP : carnet de contacts en ligne de commande',
    description: 'Menu (ajouter, lister, rechercher, supprimer), validation du téléphone, sauvegarde automatique dans contacts.csv et gestion des erreurs avec try/except.',
    hints: ['Écrivez d’abord charger_contacts() et sauvegarder_contacts().', 'Le module csv simplifie la lecture et l’écriture.'],
    solution: {"lang": "python", "code": "import csv\nimport os\n\nFICHIER = \"contacts.csv\"\n\ndef charger_contacts():\n    contacts = []\n    if os.path.exists(FICHIER):\n        try:\n            with open(FICHIER, newline=\"\", encoding=\"utf-8\") as f:\n                for ligne in csv.DictReader(f):\n                    contacts.append(ligne)\n        except (OSError, csv.Error) as e:\n            print(\"Impossible de lire le fichier :\", e)\n    return contacts\n\ndef sauvegarder_contacts(contacts):\n    try:\n        with open(FICHIER, \"w\", newline=\"\", encoding=\"utf-8\") as f:\n            ecrivain = csv.DictWriter(f, fieldnames=[\"nom\", \"telephone\"])\n            ecrivain.writeheader()\n            ecrivain.writerows(contacts)\n    except OSError as e:\n        print(\"Erreur de sauvegarde :\", e)\n\ndef telephone_valide(tel):\n    # 10 chiffres commençant par 0 (ex. 0612345678)\n    return len(tel) == 10 and tel.isdigit() and tel[0] == \"0\"\n\ndef ajouter(contacts):\n    nom = input(\"Nom : \").strip()\n    if nom == \"\":\n        print(\"Le nom est obligatoire.\")\n        return\n    tel = input(\"Téléphone : \").strip()\n    if not telephone_valide(tel):\n        print(\"Téléphone invalide (10 chiffres commençant par 0).\")\n        return\n    contacts.append({\"nom\": nom, \"telephone\": tel})\n    sauvegarder_contacts(contacts)\n    print(\"Contact ajouté.\")\n\ndef lister(contacts):\n    if len(contacts) == 0:\n        print(\"Aucun contact.\")\n    for i, c in enumerate(contacts, start=1):\n        print(f\"{i}. {c['nom']} — {c['telephone']}\")\n\ndef rechercher(contacts):\n    texte = input(\"Nom à rechercher : \").lower()\n    trouves = [c for c in contacts if texte in c[\"nom\"].lower()]\n    if trouves:\n        lister(trouves)\n    else:\n        print(\"Aucun résultat.\")\n\ndef supprimer(contacts):\n    lister(contacts)\n    try:\n        num = int(input(\"Numéro à supprimer : \"))\n        c = contacts.pop(num - 1)\n        sauvegarder_contacts(contacts)\n        print(c[\"nom\"], \"supprimé.\")\n    except ValueError:\n        print(\"Veuillez entrer un nombre.\")\n    except IndexError:\n        print(\"Numéro inexistant.\")\n\ncontacts = charger_contacts()\nchoix = \"\"\nwhile choix != \"5\":\n    print(\"\\n1. Ajouter  2. Lister  3. Rechercher  4. Supprimer  5. Quitter\")\n    choix = input(\"Votre choix : \")\n    if choix == \"1\":\n        ajouter(contacts)\n    elif choix == \"2\":\n        lister(contacts)\n    elif choix == \"3\":\n        rechercher(contacts)\n    elif choix == \"4\":\n        supprimer(contacts)\n    elif choix != \"5\":\n        print(\"Choix invalide.\")\nprint(\"Au revoir !\")", "explain": "Le fichier CSV est chargé au démarrage et réécrit après chaque ajout ou suppression : c’est la « sauvegarde automatique ». csv.DictReader et DictWriter manipulent chaque contact comme un dictionnaire {nom, telephone}. try/except attrape les erreurs prévisibles : fichier illisible, saisie qui n’est pas un nombre (ValueError), numéro hors de la liste (IndexError). La règle du téléphone (10 chiffres commençant par 0) est un exemple à adapter."},
  },

  /* ── Examens & EFM ── */
  { category: 'examens', kind: 'blanc', title: 'Examen blanc interactif — Python fondamentaux', description: '10 questions, 15 minutes, correction détaillée à la fin.', year: 2026, duration: 15, points: 20, quiz: { count: 10 } },
  { category: 'examens', kind: 'efm', title: 'EFM Python — partie pratique', description: 'Exercices sur machine : chaînes, listes, dictionnaires et fonctions.', year: 2025, session: 'Session de juin', duration: 180, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'regional', title: 'EFM régional — Programmation Python', description: 'Thèmes récurrents : chaînes, listes, dictionnaires, fonctions, fichiers.', year: 2025, session: 'Session normale', duration: 240, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'efm', title: 'EFM Python', description: 'Épreuve théorique et pratique.', year: 2024, session: 'Session de juin', duration: 180, points: 40, file: null, correction: null },
  { category: 'examens', kind: 'ancien', title: 'Contrôle continu — chaînes de caractères', description: 'Méthodes de chaînes, tranches et parcours.', year: 2024, session: 'Semestre 1', duration: 60, points: 20, file: null, correction: null },
  {
    category: 'cours', kind: 'lecon', chapter: 'ch6', level: 'intermediaire', minutes: 15, date: '2026-12-16',
    title: 'Lire et écrire des fichiers, gérer les erreurs',
    description: 'open() et with, les modes r / w / a, puis try / except / finally pour que le programme ne plante pas.',
    content: [
      { h: 'Ouvrir un fichier avec with' },
      { p: 'with ferme automatiquement le fichier à la fin du bloc, même en cas d’erreur. Précisez toujours encoding="utf-8" pour les accents.' },
      { code: 'with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("Yassine;15\\n")\n    f.write("Sara;17\\n")\n\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    for ligne in f:\n        nom, note = ligne.strip().split(";")\n        print(nom, "→", int(note))', lang: 'python' },
      { h: 'Les modes d’ouverture' },
      { list: ['"r" : lecture (erreur si le fichier n’existe pas)', '"w" : écriture, le contenu existant est effacé', '"a" : ajout à la fin du fichier', '"r+" : lecture et écriture'] },
      { h: 'Gérer les erreurs avec try / except' },
      { p: 'Une exception arrête le programme… sauf si on l’intercepte. On attrape l’erreur précise attendue, jamais toutes les erreurs « au hasard ».' },
      { code: 'try:\n    age = int(input("Âge : "))\n    print(100 / age)\nexcept ValueError:\n    print("Entrez un nombre entier.")\nexcept ZeroDivisionError:\n    print("L’âge ne peut pas être 0.")\nelse:\n    print("Calcul réussi.")\nfinally:\n    print("Fin du programme.")', lang: 'python' },
      { list: ['else s’exécute seulement s’il n’y a pas eu d’exception', 'finally s’exécute dans tous les cas (fermeture, message de fin…)', 'raise ValueError("message") déclenche volontairement une erreur'] },
      { def: ['FileNotFoundError', 'Exception levée quand on ouvre en lecture un fichier qui n’existe pas.'] },
      { note: 'Erreur fréquente en contrôle : oublier strip() en lisant un fichier ligne par ligne. Chaque ligne se termine par "\\n".' },
    ],
  },
];
