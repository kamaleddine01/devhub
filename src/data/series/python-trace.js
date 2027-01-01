// Généré à partir de « exercices_break et continue » : sorties obtenues en exécutant chaque programme.
export default {
 "category": "exercices",
 "type": "serie",
 "chapter": "ch2",
 "level": "intermediaire",
 "minutes": 120,
 "title": "Suivre l’exécution — for, while, break et continue (12 exercices)",
 "description": "Lisez chaque programme et prédisez ce qu’il affiche. Excellent entraînement pour les questions de traçage des contrôles.",
 "note": "Les sorties de la correction ont été obtenues en exécutant réellement chaque programme. Faites l’exercice sur papier avant de vérifier.",
 "file": {
  "url": "https://drive.google.com/file/d/12jjXl_8rX7T2ZaqOHcq-B83qaGX-Qwuw/view",
  "format": "Word"
 },
 "items": [
  {
   "title": "Niveau 1 — Les nombres impairs (continue)",
   "text": "```python\nfor i in range(1, 8):\n    if i % 2 == 0:\n        continue\n    print(i)\n```\na) Quelle est la sortie affichée ?\nb) Combien de fois l’instruction continue est-elle exécutée ?",
   "solution": {
    "lang": "text",
    "code": "1\n3\n5\n7",
    "explain": "continue est exécutée 3 fois (pour i = 2, 4 et 6) : ces valeurs ne sont pas affichées."
   }
  },
  {
   "title": "Niveau 1 — Arrêt anticipé (break)",
   "text": "```python\nfor i in range(1, 10):\n    if i * i > 30:\n        break\n    print(i, end=\" \")\nprint()\nprint(\"i =\", i)\n```\na) Quelle est la sortie affichée ?\nb) Quelle est la valeur finale de i ?",
   "solution": {
    "lang": "text",
    "code": "1 2 3 4 5 \ni = 6",
    "explain": "Pour i = 6, 6 × 6 = 36 > 30 : le break sort de la boucle avant l’affichage. i garde la valeur 6."
   }
  },
  {
   "title": "Niveau 1 — Somme avec while et continue",
   "text": "```python\nn = 1\ns = 0\nwhile n <= 10:\n    if n % 3 == 0:\n        n += 1\n        continue\n    s += n\n    n += 1\nprint(s, n)\n```\na) Quelle est la sortie affichée ?\nb) Donnez les valeurs finales de s et de n.",
   "solution": {
    "lang": "text",
    "code": "37 11",
    "explain": "s = 1+2+4+5+7+8+10 = 37 (les multiples de 3 sont sautés). La boucle s’arrête quand n vaut 11. Remarquez le n += 1 avant continue : sans lui, la boucle serait infinie."
   }
  },
  {
   "title": "Niveau 1 — Boucle infinie contrôlée",
   "text": "```python\nx = 100\ncompteur = 0\nwhile True:\n    x = x // 2\n    compteur += 1\n    if x < 10:\n        break\nprint(x, compteur)\n```\na) Quelle est la sortie affichée ?\nb) Combien de tours sont effectués avant le break ?",
   "solution": {
    "lang": "text",
    "code": "6 4",
    "explain": "x passe par 50, 25, 12 puis 6 : 4 tours. Au 4e tour, 6 < 10 déclenche le break."
   }
  },
  {
   "title": "Niveau 2 — break dans une boucle imbriquée",
   "text": "```python\nfor i in range(1, 4):\n    for j in range(1, 4):\n        if j == i:\n            break\n        print(i, j)\n```\na) Quelle est la sortie affichée ?\nb) Le break arrête-t-il la boucle sur i ou seulement celle sur j ? Justifiez.",
   "solution": {
    "lang": "text",
    "code": "2 1\n3 1\n3 2",
    "explain": "Le break n’arrête que la boucle la plus proche (sur j) ; la boucle sur i continue. Pour i = 1, le break a lieu dès j = 1, rien n’est affiché."
   }
  },
  {
   "title": "Niveau 2 — continue dans une boucle imbriquée",
   "text": "```python\ntotal = 0\nfor i in range(1, 5):\n    for j in range(1, 5):\n        if (i + j) % 2 == 1:\n            continue\n        total += i * j\nprint(total)\n```\na) Quelle est la sortie affichée ?\nb) Quelles sont les valeurs finales de i et de j ?",
   "solution": {
    "lang": "text",
    "code": "52",
    "explain": "Seuls les couples où i + j est pair sont additionnés : 1+3+4+8+3+9+8+16 = 52. À la fin, i = 4 et j = 4."
   }
  },
  {
   "title": "Niveau 2 — Parcours d’une chaîne",
   "text": "```python\nmot = \"programmation\"\nvoyelles = 0\nresultat = \"\"\nfor lettre in mot:\n    if lettre == \"m\":\n        break\n    if lettre in \"aeiou\":\n        voyelles += 1\n        continue\n    resultat += lettre\nprint(resultat, voyelles)\n```\na) Quelle est la sortie affichée ?\nb) Quelle est la valeur finale de la variable lettre ?",
   "solution": {
    "lang": "text",
    "code": "prgr 2",
    "explain": "Lettres lues : p, r, o (voyelle), g, r, a (voyelle), puis m déclenche le break. lettre vaut donc \"m\"."
   }
  },
  {
   "title": "Niveau 2 — Parcours d’une liste de notes",
   "text": "```python\nnotes = [12, 15, 8, -1, 14, 10]\nsomme = 0\nnb = 0\nfor note in notes:\n    if note < 0:\n        break\n    if note < 10:\n        continue\n    somme += note\n    nb += 1\nmoyenne = somme / nb\nprint(moyenne)\n```\na) Quelle est la sortie affichée ?\nb) Donnez les valeurs finales de somme, nb et note.",
   "solution": {
    "lang": "text",
    "code": "13.5",
    "explain": "12 et 15 sont retenues, 8 est sautée (continue), -1 arrête la boucle (break) : 14 et 10 ne sont jamais lues. somme = 27, nb = 2, note = -1, moyenne = 13.5."
   }
  },
  {
   "title": "Niveau 3 — Suite de Fibonacci",
   "text": "```python\na = 0\nb = 1\nk = 0\nwhile k < 6:\n    a, b = b, a + b\n    k += 1\n    if a % 2 == 0:\n        continue\n    print(a, end=\" \")\n```\na) Quelle est la sortie affichée ?\nb) Donnez les valeurs finales de a, b et k.",
   "solution": {
    "lang": "text",
    "code": "1 1 3 5 ",
    "explain": "a prend les valeurs 1, 1, 2, 3, 5, 8 ; les valeurs paires (2 et 8) sont sautées par continue. À la fin : a = 8, b = 13, k = 6."
   }
  },
  {
   "title": "Niveau 3 — Nombres premiers avec for … else",
   "text": "```python\nfor n in range(2, 12):\n    for d in range(2, n):\n        if n % d == 0:\n            break\n    else:\n        print(n, \"est premier\")\n```\nRappel : le bloc else d’une boucle for s’exécute uniquement si la boucle se termine sans break.\na) Quelle est la sortie affichée ?\nb) Donnez les valeurs finales de n et de d.",
   "solution": {
    "lang": "text",
    "code": "2 est premier\n3 est premier\n5 est premier\n7 est premier\n11 est premier",
    "explain": "n = 11 est le dernier testé ; sa boucle sur d va de 2 à 10 sans break, donc d = 10. Pour n = 2, la boucle sur d est vide et le else s’exécute : 2 est bien premier."
   }
  },
  {
   "title": "Niveau 3 — Suite de Syracuse (avec limite)",
   "text": "```python\nessais = 0\nnombre = 27\nwhile nombre != 1:\n    essais += 1\n    if nombre % 2 == 0:\n        nombre //= 2\n        continue\n    nombre = 3 * nombre + 1\n    if essais > 8:\n        break\nprint(essais, nombre)\n```\na) Quelle est la sortie affichée ?\nb) La boucle s’est-elle arrêtée parce que nombre == 1 ou à cause du break ?",
   "solution": {
    "lang": "text",
    "code": "10 214",
    "explain": "Arrêt à cause du break : au 10e essai (essais > 8, sur un nombre impair), nombre vaut 214 et n’a donc pas atteint 1."
   }
  },
  {
   "title": "Niveau 3 — Recherche d’un produit",
   "text": "```python\ntrouve = False\nfor a in range(1, 10):\n    for b in range(a, 10):\n        if a * b == 24:\n            trouve = True\n            break\n    if trouve:\n        break\nprint(a, b, trouve)\n```\na) Quelle est la sortie affichée ?\nb) Pourquoi a-t-on besoin de la variable trouve et du second break ?",
   "solution": {
    "lang": "text",
    "code": "3 8 True",
    "explain": "Le premier break ne quitte que la boucle sur b. trouve permet à la boucle sur a de savoir qu’il faut s’arrêter aussi : sinon la recherche continuerait (et a, b changeraient). 3 × 8 = 24 est le premier couple trouvé."
   }
  }
 ]
};
