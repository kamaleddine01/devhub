// Corrigés ajoutés par DEVHUB le 2026-12-26 pour compléter les séries des formateurs.
// Chaque corrigé a été exécuté avec les exemples de l’énoncé (le pseudo-code via une traduction en Python).
// Clé : '<fichier>:<export>' → { indice de l’exercice: { lang, code, explain } }.
export default {
 "algorithmique-4:tableaux": {
  "1": {
   "lang": "algo",
   "code": "Pour i ← 1 à 20 Faire\n   Écrire(\"Entrez l'élément \", i, \" :\")\n   Lire(T[i])\nFinPour\nPour i ← 1 à 20 Faire\n   Écrire(T[i])\nFinPour",
   "explain": "Une boucle Pour de 1 à 20 suffit : à chaque tour on lit une case. La deuxième boucle n’est là que pour vérifier le contenu."
  },
  "2": {
   "lang": "algo",
   "code": "Pour i ← 1 à 15 Faire\n   Écrire(\"T[\", i, \"] = \", T[i])\nFinPour",
   "explain": "On parcourt toutes les cases de 1 à 15 et on affiche chacune avec son indice."
  },
  "3": {
   "lang": "algo",
   "code": "Constante N = 50\ns ← 0\nPour i ← 1 à N Faire\n   s ← s + T[i]\nFinPour\nÉcrire(\"Somme : \", s)",
   "explain": "s commence à 0 puis on lui ajoute chaque case. Avec une constante N, il suffit de changer une seule ligne si la taille change."
  },
  "4": {
   "lang": "algo",
   "code": "s ← 0\nPour i ← 1 à 30 Faire\n   s ← s + Notes[i]\nFinPour\nmoyenne ← s / 30\nÉcrire(\"Moyenne : \", moyenne)",
   "explain": "On calcule d’abord la somme, puis on divise une seule fois par le nombre d’éléments, après la boucle."
  },
  "5": {
   "lang": "algo",
   "code": "max ← T[1]\nPour i ← 2 à 40 Faire\n   Si T[i] > max Alors\n      max ← T[i]\n   FinSi\nFinPour\nÉcrire(\"Maximum : \", max)",
   "explain": "On part de la première case (et non de 0, qui serait faux si toutes les valeurs sont négatives), puis on compare avec les 39 autres."
  },
  "7": {
   "lang": "algo",
   "code": "nb ← 0\nPour i ← 1 à 50 Faire\n   Si T[i] > 0 Alors\n      nb ← nb + 1\n   FinSi\nFinPour\nÉcrire(\"Éléments positifs : \", nb)",
   "explain": "Un compteur initialisé à 0 augmente de 1 chaque fois que la condition est vraie. Ici 0 n’est pas compté comme positif."
  },
  "8": {
   "lang": "algo",
   "code": "nb ← 0\nPour i ← 1 à 30 Faire\n   Si T[i] MOD 2 = 0 Alors\n      nb ← nb + 1\n   FinSi\nFinPour\nÉcrire(\"Éléments pairs : \", nb)",
   "explain": "Un nombre est pair quand le reste de sa division par 2 (MOD 2) vaut 0."
  },
  "9": {
   "lang": "algo",
   "code": "Écrire(\"Élément à chercher :\")\nLire(X)\ntrouve ← Faux\ni ← 1\nTantQue i <= 20 ET NON trouve Faire\n   Si T[i] = X Alors\n      trouve ← Vrai\n   FinSi\n   i ← i + 1\nFinTantQue\nSi trouve Alors\n   Écrire(\"Trouvé\")\nSinon\n   Écrire(\"Non trouvé\")\nFinSi",
   "explain": "Un TantQue permet de s’arrêter dès que l’élément est trouvé, au lieu de parcourir tout le tableau. Le booléen trouve mémorise le résultat."
  },
  "11": {
   "lang": "algo",
   "code": "Pour i ← 1 à 30 Faire\n   T2[i] ← T1[i]\nFinPour",
   "explain": "On ne peut pas copier un tableau d’un seul coup en algorithme : on recopie case par case, au même indice."
  },
  "12": {
   "lang": "algo",
   "code": "Écrire(\"Coefficient K :\")\nLire(K)\nPour i ← 1 à 20 Faire\n   T[i] ← T[i] * K\nFinPour\nPour i ← 1 à 20 Faire\n   Écrire(T[i])\nFinPour",
   "explain": "On modifie chaque case sur place (T[i] ← T[i] * K), puis on affiche le tableau dans une seconde boucle."
  },
  "13": {
   "lang": "algo",
   "code": "Pour i ← 1 à 15 Faire\n   T[i] ← i * i\nFinPour\nPour i ← 1 à 15 Faire\n   Écrire(\"T[\", i, \"] = \", T[i])\nFinPour",
   "explain": "La valeur de chaque case se calcule à partir de son indice : la case i reçoit i²."
  },
  "14": {
   "lang": "algo",
   "code": "Pour i ← 1 à 10 Faire\n   T3[i] ← T1[i]\n   T3[i + 10] ← T2[i]\nFinPour",
   "explain": "Une seule boucle suffit : la case i de T1 va en position i de T3, et la case i de T2 va en position i + 10."
  },
  "15": {
   "lang": "algo",
   "code": "Pour i ← 1 à 4 Faire\n   Pour j ← 1 à 5 Faire\n      Écrire(\"M[\", i, \",\", j, \"] :\")\n      Lire(M[i, j])\n   FinPour\nFinPour",
   "explain": "Deux boucles imbriquées : la boucle extérieure parcourt les 4 lignes, la boucle intérieure les 5 colonnes de chaque ligne, soit 20 saisies."
  },
  "16": {
   "lang": "algo",
   "code": "Pour i ← 1 à 3 Faire\n   ligne ← \"\"\n   Pour j ← 1 à 4 Faire\n      ligne ← ligne + M[i, j] + \"   \"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "On construit chaque ligne dans une chaîne puis on l’affiche : on obtient ainsi 3 lignes de 4 valeurs, comme un tableau. Avec votre formateur, vous pouvez aussi écrire Écrire(M[i, j], \"  \") sans retour à la ligne, puis Écrire() à la fin de chaque ligne."
  },
  "17": {
   "lang": "algo",
   "code": "s ← 0\nPour i ← 1 à 5 Faire\n   Pour j ← 1 à 6 Faire\n      s ← s + M[i, j]\n   FinPour\nFinPour\nÉcrire(\"Somme : \", s)",
   "explain": "Même principe que pour un tableau, mais avec deux boucles imbriquées pour passer par les 30 cases."
  },
  "18": {
   "lang": "algo",
   "code": "Pour i ← 1 à 4 Faire\n   s ← 0\n   Pour j ← 1 à 5 Faire\n      s ← s + M[i, j]\n   FinPour\n   Écrire(\"Somme de la ligne \", i, \" : \", s)\nFinPour",
   "explain": "Attention à la place de s ← 0 : il faut le remettre à zéro au début de chaque ligne, sinon on additionne toutes les lignes ensemble."
  }
 },
 "algorithmique-5:b12": {
  "0": {
   "lang": "algo",
   "code": "Pour i ← 1 à 20 Faire\n   Lire(T[i])\nFinPour\nmax ← T[1]\npos ← 1\nPour i ← 2 à 20 Faire\n   Si T[i] > max Alors\n      max ← T[i]\n      pos ← i\n   FinSi\nFinPour\nÉcrire(\"Maximum : \", max, \" à la position \", pos)",
   "explain": "On garde en même temps la valeur maximale et son indice. Avec >, en cas d’égalité, c’est la première position qui est retenue."
  },
  "1": {
   "lang": "algo",
   "code": "s ← 0\nPour i ← 1 à 10 Faire\n   Lire(T[i])\n   s ← s + T[i]\nFinPour\nÉcrire(\"Somme : \", s)",
   "explain": "On peut additionner au moment de la saisie : une seule boucle suffit."
  },
  "2": {
   "lang": "algo",
   "code": "Pour i ← 1 à 10 Faire\n   Lire(T[i])\nFinPour\nPour i ← 1 à 10 Faire\n   f ← 1\n   Pour k ← 2 à T[i] Faire\n      f ← f * k\n   FinPour\n   Écrire(T[i], \"! = \", f)\nFinPour",
   "explain": "Pour chaque case, on recalcule une factorielle avec une boucle intérieure. f est remis à 1 avant chaque calcul ; pour 0 et 1, la boucle ne tourne pas et le résultat est bien 1."
  },
  "3": {
   "lang": "algo",
   "code": "pos ← 0\nnul ← 0\nneg ← 0\nPour i ← 1 à 10 Faire\n   Lire(T[i])\n   Si T[i] > 0 Alors\n      pos ← pos + 1\n   SinonSi T[i] = 0 Alors\n      nul ← nul + 1\n   Sinon\n      neg ← neg + 1\n   FinSi\nFinPour\nÉcrire(\"Positives : \", pos, \", nulles : \", nul, \", négatives : \", neg)",
   "explain": "Trois compteurs et un Si / SinonSi / Sinon : chaque valeur tombe dans exactement un des trois cas."
  },
  "4": {
   "lang": "algo",
   "code": "Pour i ← 1 à 10 Faire\n   Répéter\n      Lire(T[i])\n   Jusqu’à T[i] > 0\nFinPour\nPour i ← 1 à 10 Faire\n   ligne ← \"\"\n   Pour k ← 1 à T[i] Faire\n      ligne ← ligne + \"*\"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "Le Répéter refuse les valeurs nulles ou négatives. Ensuite, pour chaque case, une boucle intérieure ajoute autant d’étoiles que la valeur de la case."
  },
  "5": {
   "lang": "algo",
   "code": "Pour i ← 1 à 10 Faire\n   Lire(T[i])\nFinPour\nPour i ← 1 à 5 Faire\n   tmp ← T[i]\n   T[i] ← T[11 - i]\n   T[11 - i] ← tmp\nFinPour\nPour i ← 1 à 10 Faire\n   Écrire(T[i])\nFinPour",
   "explain": "La case i s’échange avec la case 11 − i. On s’arrête à la moitié (5) : en allant jusqu’à 10, chaque paire serait échangée deux fois et le tableau reviendrait à l’état initial. La variable tmp évite de perdre une valeur pendant l’échange."
  },
  "6": {
   "lang": "algo",
   "code": "Pour i ← 1 à 10 Faire\n   Lire(T[i])\nFinPour\nÉcrire(\"Valeur à chercher :\")\nLire(x)\npos ← 0\ni ← 1\nTantQue i <= 10 ET pos = 0 Faire\n   Si T[i] = x Alors\n      pos ← i\n   FinSi\n   i ← i + 1\nFinTantQue\nSi pos = 0 Alors\n   Écrire(x, \" n'existe pas dans le tableau\")\nSinon\n   Écrire(x, \" se trouve à la position \", pos)\nFinSi",
   "explain": "pos vaut 0 tant qu’on n’a rien trouvé (aucune case n’a l’indice 0). La boucle s’arrête dès la première occurrence."
  },
  "7": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un mot :\")\nLire(mot)\nn ← Longueur(mot)\npalindrome ← Vrai\ni ← 1\nTantQue i <= n DIV 2 ET palindrome Faire\n   Si Extraire(mot, i, 1) <> Extraire(mot, n - i + 1, 1) Alors\n      palindrome ← Faux\n   FinSi\n   i ← i + 1\nFinTantQue\nSi palindrome Alors\n   Écrire(mot, \" est un palindrome\")\nSinon\n   Écrire(mot, \" n'est pas un palindrome\")\nFinSi",
   "explain": "On compare la 1re lettre avec la dernière, la 2e avec l’avant-dernière, etc., jusqu’au milieu. Une seule différence suffit pour conclure. Extraire(mot, i, 1) donne la lettre en position i (selon le cours, on écrit aussi mot[i])."
  },
  "8": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un mot :\")\nLire(mot)\nmiroir ← \"\"\nPour i ← Longueur(mot) à 1 Pas -1 Faire\n   miroir ← miroir + Extraire(mot, i, 1)\nFinPour\nÉcrire(\"Mot miroir : \", miroir)",
   "explain": "On parcourt le mot de la dernière lettre à la première (Pas -1) et on ajoute chaque lettre à la fin de miroir."
  },
  "9": {
   "lang": "algo",
   "code": "Répéter\n   Écrire(\"Entier positif ou nul :\")\n   Lire(n)\nJusqu’à n >= 0\nPour i ← 1 à 16 Faire\n   B[i] ← 0\nFinPour\ni ← 16\nTantQue n > 0 Faire\n   B[i] ← n MOD 2\n   n ← n DIV 2\n   i ← i - 1\nFinTantQue\nligne ← \"\"\nPour i ← 1 à 16 Faire\n   ligne ← ligne + B[i]\nFinPour\nÉcrire(ligne)",
   "explain": "On divise n par 2 tant qu’il est positif : chaque reste est un bit. Les restes arrivent du bit de poids faible au bit de poids fort, donc on remplit le tableau en partant de la fin (case 16). Le tableau est d’abord mis à 0 pour les bits non utilisés."
  },
  "11": {
   "lang": "algo",
   "code": "s ← 0\nPour i ← 1 à 20 Faire\n   Écrire(\"Note du stagiaire \", i, \" :\")\n   Lire(Notes[i])\n   s ← s + Notes[i]\nFinPour\nmoyenne ← s / 20\nnb ← 0\nPour i ← 1 à 20 Faire\n   Si Notes[i] > moyenne Alors\n      nb ← nb + 1\n   FinSi\nFinPour\nÉcrire(\"Moyenne : \", moyenne)\nÉcrire(nb, \" notes sont supérieures à la moyenne\")",
   "explain": "Le tableau est indispensable ici : il faut connaître la moyenne avant de comparer, donc garder toutes les notes pour un second parcours."
  },
  "12": {
   "lang": "algo",
   "code": "Pour i ← 1 à 8 Faire\n   Lire(T1[i])\nFinPour\nPour i ← 1 à 8 Faire\n   Lire(T2[i])\nFinPour\nPour i ← 1 à 8 Faire\n   R[i] ← T1[i] + T2[i]\n   Écrire(R[i])\nFinPour",
   "explain": "Les deux tableaux ont la même longueur : la case i du résultat est la somme des cases i des deux tableaux. Avec l’exemple, on obtient 11 14 12 11 2 8 11 10."
  }
 },
 "python-2:tableauxPython": {
  "0": {
   "lang": "python",
   "code": "temperatures = [18, 22, 19, 25, 21]\nprint(temperatures)  # [18, 22, 19, 25, 21]",
   "explain": "En Python, un tableau s’écrit comme une liste entre crochets. En algorithme : temperatures : Tableau[1..5] de Entier, puis une affectation par case."
  },
  "1": {
   "lang": "python",
   "code": "couleurs = [\"rouge\", \"bleu\", \"vert\", \"jaune\", \"orange\"]\nprint(couleurs[0])   # rouge\nprint(couleurs[2])   # vert\nprint(couleurs[-1])  # orange",
   "explain": "En Python les indices commencent à 0 : la troisième couleur est couleurs[2]. L’indice -1 désigne toujours le dernier élément, quelle que soit la taille."
  },
  "2": {
   "lang": "python",
   "code": "prenoms = [\"Sara\", \"Youssef\", \"Imane\", \"Omar\", \"Hiba\", \"Adam\", \"Nora\"]\nprint(len(prenoms))  # 7",
   "explain": "len() donne le nombre d’éléments (Longueur() en algorithme)."
  },
  "3": {
   "lang": "python",
   "code": "notes = [12, 15, 8, 14, 10]\nnotes[2] = 18\nprint(notes)  # [12, 15, 18, 14, 10]",
   "explain": "On modifie une case en lui affectant une nouvelle valeur par son indice. L’indice 2 est la troisième case."
  },
  "5": {
   "lang": "python",
   "code": "resultats = []\nprint(len(resultats))  # 0\nif len(resultats) == 0:\n    print(\"Le tableau est vide\")",
   "explain": "Un tableau vide s’écrit [] ; sa taille vaut 0."
  },
  "6": {
   "lang": "python",
   "code": "nombres = [5, 10, 15, 20, 25]\nfor n in nombres:\n    print(n)",
   "explain": "Avec for … in, la variable n prend directement chaque valeur du tableau : pas besoin d’indice. En algorithme : Pour chaque n dans nombres Faire."
  },
  "8": {
   "lang": "python",
   "code": "ages = [25, 30, 22, 28, 35]\ni = 0\nwhile i < len(ages):\n    print(ages[i])\n    i += 1",
   "explain": "Avec while, c’est à nous de gérer l’indice : on l’initialise à 0, on teste i < len(ages) et on n’oublie pas i += 1, sinon la boucle ne s’arrête jamais."
  },
  "9": {
   "lang": "python",
   "code": "lettres = [\"A\", \"B\", \"C\", \"D\", \"E\"]\nfor i in range(len(lettres) - 1, -1, -1):\n    print(lettres[i])",
   "explain": "range(4, -1, -1) donne 4, 3, 2, 1, 0 : on part du dernier indice et on descend jusqu’à 0 (la borne -1 est exclue). En algorithme : Pour i ← 5 à 1 Pas -1."
  },
  "10": {
   "lang": "python",
   "code": "prix = [15.5, 22.0, 8.75, 30.0, 12.5]\nfor p in prix:\n    if p > 15:\n        print(p)",
   "explain": "On parcourt tout le tableau et on n’affiche que les éléments qui vérifient la condition."
  },
  "11": {
   "lang": "python",
   "code": "reponses = [\"oui\", \"non\", \"oui\", \"oui\", \"non\", \"oui\"]\ncompteur = 0\nfor r in reponses:\n    if r == \"oui\":\n        compteur += 1\nprint(\"Nombre de oui :\", compteur)  # 4",
   "explain": "Un compteur initialisé à 0, augmenté de 1 à chaque « oui ». (reponses.count(\"oui\") donne le même résultat, mais l’exercice demande la boucle.)"
  },
  "12": {
   "lang": "python",
   "code": "fruits = [\"pomme\", \"banane\", \"orange\"]\nfruits.append(\"fraise\")\nprint(fruits)  # ['pomme', 'banane', 'orange', 'fraise']",
   "explain": "append() ajoute un élément à la fin du tableau, qui grandit d’une case."
  },
  "13": {
   "lang": "python",
   "code": "nombres = [10, 20, 30, 40]\nnombres.insert(2, 25)\nprint(nombres)  # [10, 20, 25, 30, 40]",
   "explain": "insert(indice, valeur) place la valeur à l’indice donné et décale les éléments suivants d’une case vers la droite."
  },
  "14": {
   "lang": "python",
   "code": "animaux = [\"chat\", \"chien\", \"lapin\", \"chien\", \"oiseau\"]\nanimaux.remove(\"chien\")\nprint(animaux)  # ['chat', 'lapin', 'chien', 'oiseau']",
   "explain": "remove() supprime seulement la première occurrence : le deuxième « chien » reste. Si la valeur n’existe pas, Python lève une erreur ValueError."
  },
  "15": {
   "lang": "python",
   "code": "mois = [\"janvier\", \"février\", \"mars\", \"avril\", \"mai\"]\ndel mois[3]          # ou : supprime = mois.pop(3)\nprint(mois)  # ['janvier', 'février', 'mars', 'mai']",
   "explain": "del supprime par indice. pop(3) fait la même chose mais retourne en plus l’élément supprimé, si on en a besoin."
  },
  "16": {
   "lang": "python",
   "code": "scores = [100, 85, 92, 78, 95]\nscores.clear()\nprint(scores, len(scores))  # [] 0",
   "explain": "clear() vide le tableau sur place ; il existe toujours mais sa taille vaut 0."
  },
  "18": {
   "lang": "python",
   "code": "valeurs = [12, 8, 15, 22, 5]\nsomme = 0\nfor v in valeurs:\n    somme += v\nprint(\"Somme :\", somme)  # 62",
   "explain": "L’accumulateur somme commence à 0 et on lui ajoute chaque élément."
  },
  "19": {
   "lang": "python",
   "code": "notes = [14, 16, 12, 18, 15]\nsomme = 0\nfor n in notes:\n    somme += n\nmoyenne = somme / len(notes)\nprint(\"Moyenne :\", round(moyenne, 2))  # 15.0",
   "explain": "On divise la somme par le nombre d’éléments, puis round(…, 2) arrondit à 2 décimales."
  },
  "20": {
   "lang": "python",
   "code": "temperatures = [18, 25, 22, 30, 19, 28]\nmax_t = temperatures[0]\nfor t in temperatures:\n    if t > max_t:\n        max_t = t\nprint(\"Maximum :\", max_t)  # 30",
   "explain": "On initialise avec le premier élément, pas avec 0 (faux si toutes les valeurs étaient négatives). On évite d’appeler la variable max, qui est le nom d’une fonction Python."
  },
  "21": {
   "lang": "python",
   "code": "distances = [5.2, 3.8, 7.1, 2.5, 6.0]\nmin_d = distances[0]\nfor d in distances:\n    if d < min_d:\n        min_d = d\nprint(\"Minimum :\", min_d)  # 2.5",
   "explain": "Même principe que le maximum, avec < au lieu de >."
  },
  "23": {
   "lang": "python",
   "code": "facteurs = [2, 3, 4, 5]\nproduit = 1\nfor f in facteurs:\n    produit *= f\nprint(\"Produit :\", produit)  # 120",
   "explain": "Pour un produit, l’accumulateur commence à 1 : avec 0, le résultat serait toujours 0."
  },
  "24": {
   "lang": "python",
   "code": "prenoms = [\"Alice\", \"Bob\", \"Clara\", \"David\", \"Emma\"]\ntrouve = False\nfor p in prenoms:\n    if p == \"Clara\":\n        trouve = True\n        break\nif trouve:\n    print(\"Clara est dans la liste\")\nelse:\n    print(\"Clara n'est pas dans la liste\")",
   "explain": "Le booléen trouve passe à True dès que l’élément est rencontré ; break arrête la boucle car la suite est inutile."
  },
  "25": {
   "lang": "python",
   "code": "nombres = [10, 20, 30, 40, 50]\nposition = -1\nfor i in range(len(nombres)):\n    if nombres[i] == 30:\n        position = i\n        break\nprint(\"Indice de 30 :\", position)  # 2",
   "explain": "On a besoin de l’indice, donc on parcourt avec range(len(…)). -1 signifie « non trouvé », car aucun indice ne vaut -1 dans ce parcours."
  },
  "27": {
   "lang": "python",
   "code": "ages = [15, 22, 17, 30, 12, 25, 19]\njeunes = []\nfor a in ages:\n    if 18 <= a <= 25:\n        jeunes.append(a)\nprint(jeunes)  # [22, 25, 19]",
   "explain": "On part d’un tableau vide et on ajoute avec append() les âges qui respectent la condition. « inclus » signifie <= des deux côtés."
  },
  "28": {
   "lang": "python",
   "code": "notes = [\n    [15, 18, 12],  # Élève 1\n    [14, 16, 13],  # Élève 2\n    [18, 19, 15],  # Élève 3\n]\n# a) élève 2, matière 3 -> ligne 1, colonne 2\nprint(notes[1][2])  # 13\n# b) élève 1, matière 2 -> ligne 0, colonne 1\nnotes[0][1] = 20\nprint(notes[0])     # [15, 20, 12]\n# c) toutes les notes de l'élève 3\nfor n in notes[2]:\n    print(n)",
   "explain": "Dans un tableau 2D, notes[ligne][colonne]. Comme les indices commencent à 0, « élève 2, matière 3 » devient notes[1][2]. Une ligne entière (notes[2]) est elle-même un tableau qu’on peut parcourir."
  }
 },
 "algorithmique-4:fonctionsTableaux": {
  "0": {
   "lang": "python",
   "code": "def moyenne(tab):\n    somme = 0\n    for x in tab:\n        somme += x\n    return somme / len(tab)\n\nnombres = []\nfor i in range(5):\n    nombres.append(int(input(f\"Entier {i + 1} : \")))\n\nprint(\"Moyenne :\", moyenne(nombres))",
   "explain": "La fonction reçoit le tableau en paramètre et retourne la moyenne ; l’affichage reste dans le programme principal. Exemple : 4, 8, 15, 16, 23 donne 13.2."
  },
  "1": {
   "lang": "python",
   "code": "def saisir_notes(n):\n    notes = []\n    for i in range(n):\n        note = float(input(f\"Note de l'étudiant {i + 1} : \"))\n        while note < 0 or note > 20:\n            note = float(input(\"Note invalide (0 à 20), recommencez : \"))\n        notes.append(note)\n    return notes\n\ndef afficher_notes(notes):\n    for i in range(len(notes)):\n        print(f\"Étudiant {i + 1} : {notes[i]}\")\n\ndef moyenne_classe(notes):\n    somme = 0\n    for n in notes:\n        somme += n\n    return somme / len(notes)\n\ndef note_max_min(notes):\n    mx = notes[0]\n    mn = notes[0]\n    for n in notes:\n        if n > mx:\n            mx = n\n        if n < mn:\n            mn = n\n    return mx, mn\n\ndef nb_admis(notes):\n    compteur = 0\n    for n in notes:\n        if n >= 10:\n            compteur += 1\n    return compteur\n\nN = int(input(\"Nombre d'étudiants : \"))\nnotes = saisir_notes(N)\nafficher_notes(notes)\nprint(\"Moyenne de la classe :\", round(moyenne_classe(notes), 2))\nmx, mn = note_max_min(notes)\nprint(\"Note maximale :\", mx, \"- note minimale :\", mn)\nprint(\"Étudiants ayant la moyenne :\", nb_admis(notes))",
   "explain": "Une fonction par tâche, chacune avec un rôle précis. La saisie redemande la note tant qu’elle n’est pas entre 0 et 20. note_max_min retourne deux valeurs à la fois (un tuple), récupérées avec mx, mn = …"
  },
  "2": {
   "lang": "python",
   "code": "def saisir_temperatures(n):\n    temps = []\n    for i in range(n):\n        t = float(input(f\"Température du jour {i + 1} : \"))\n        while t < -50 or t > 50:\n            t = float(input(\"Valeur invalide (-50 à 50), recommencez : \"))\n        temps.append(t)\n    return temps\n\ndef afficher_temperatures(temps):\n    for i in range(len(temps)):\n        print(f\"Jour {i + 1} : {temps[i]} °C\")\n\ndef temperature_moyenne(temps):\n    somme = 0\n    for t in temps:\n        somme += t\n    return somme / len(temps)\n\ndef jours_de_gel(temps):\n    jours = []\n    for i in range(len(temps)):\n        if temps[i] < 0:\n            jours.append(i + 1)\n    return jours\n\ndef amplitude(temps):\n    mx = temps[0]\n    mn = temps[0]\n    for t in temps:\n        if t > mx:\n            mx = t\n        if t < mn:\n            mn = t\n    return mx - mn\n\nN = int(input(\"Nombre de jours : \"))\ntemps = saisir_temperatures(N)\nafficher_temperatures(temps)\nprint(\"Moyenne :\", round(temperature_moyenne(temps), 1), \"°C\")\nprint(\"Jours de gel :\", jours_de_gel(temps))\nprint(\"Amplitude thermique :\", amplitude(temps), \"°C\")",
   "explain": "jours_de_gel retourne les numéros des jours (i + 1, car on compte les jours à partir de 1) et non les températures. L’amplitude est la différence entre le maximum et le minimum, calculés en un seul parcours."
  },
  "3": {
   "lang": "python",
   "code": "def compter(mots, mot):\n    nb = 0\n    for m in mots:\n        if m == mot:\n            nb += 1\n    return nb\n\ndef plus_frequent(mots):\n    meilleur = mots[0]\n    max_nb = 0\n    for m in mots:\n        nb = compter(mots, m)\n        if nb > max_nb:\n            max_nb = nb\n            meilleur = m\n    return meilleur, max_nb\n\nphrase = input(\"Entrez une phrase : \")\nmots = phrase.lower().split()\nmot, nb = plus_frequent(mots)\nprint(f\"Le mot le plus fréquent est « {mot} » ({nb} fois)\")",
   "explain": "split() découpe la phrase en liste de mots (aux espaces) ; lower() évite de compter « Le » et « le » séparément. plus_frequent réutilise compter() pour chaque mot et garde celui qui a le plus grand nombre ; avec >, en cas d’égalité c’est le premier rencontré qui gagne."
  },
  "4": {
   "lang": "python",
   "code": "# Algorithme :\n#   Pour i ← 1 à nbLignes Faire\n#      Pour j ← 1 à nbColonnes Faire\n#         Si M[i, j] MOD 2 = 0 Alors\n#            M[i, j] ← M[i, j] * M[i, j]\n#         FinSi\n#      FinPour\n#   FinPour\n\ndef carres_pairs(mat):\n    for i in range(len(mat)):\n        for j in range(len(mat[i])):\n            if mat[i][j] % 2 == 0:\n                mat[i][j] = mat[i][j] ** 2\n\nM = [[1, 2, 3],\n     [4, 5, 6],\n     [7, 8, 9]]\ncarres_pairs(M)\nfor ligne in M:\n    print(ligne)",
   "explain": "Deux boucles imbriquées pour visiter chaque case ; on ne remplace que les valeurs paires (reste 0 dans la division par 2). La fonction modifie la matrice directement, donc elle n’a rien à retourner."
  },
  "6": {
   "lang": "python",
   "code": "ventes = [\n    [12, 15, 10, 18],  # Alice\n    [20, 22, 19, 25],  # Bob\n    [10, 10, 12, 11],  # Charlie\n    [15, 14, 18, 16],  # David\n]\nvendeurs = [\"Alice\", \"Bob\", \"Charlie\", \"David\"]\n\n# 1. Affichage en grille\ndef afficher(ventes, vendeurs):\n    print(f\"{'Vendeur':<10}{'T1':>5}{'T2':>5}{'T3':>5}{'T4':>5}\")\n    for i in range(len(ventes)):\n        ligne = f\"{vendeurs[i]:<10}\"\n        for v in ventes[i]:\n            ligne += f\"{v:>5}\"\n        print(ligne)\n\n# 2. Total de chaque ligne\ndef totaux_vendeurs(ventes):\n    totaux = []\n    for ligne in ventes:\n        s = 0\n        for v in ligne:\n            s += v\n        totaux.append(s)\n    return totaux\n\n# 3. Total de chaque colonne\ndef totaux_trimestres(ventes):\n    totaux = []\n    for j in range(len(ventes[0])):\n        s = 0\n        for i in range(len(ventes)):\n            s += ventes[i][j]\n        totaux.append(s)\n    return totaux\n\n# 4. Meilleure vente et ses coordonnées\ndef meilleure_vente(ventes):\n    meilleure = ventes[0][0]\n    li, co = 0, 0\n    for i in range(len(ventes)):\n        for j in range(len(ventes[i])):\n            if ventes[i][j] > meilleure:\n                meilleure = ventes[i][j]\n                li, co = i, j\n    return meilleure, li, co\n\nafficher(ventes, vendeurs)\nprint(\"Totaux par vendeur :\", totaux_vendeurs(ventes))\nprint(\"Totaux par trimestre :\", totaux_trimestres(ventes))\nv, i, j = meilleure_vente(ventes)\nprint(f\"Meilleure vente : {v} ({vendeurs[i]}, T{j + 1})\")",
   "explain": "Pour les totaux par trimestre, on inverse l’ordre des boucles : la boucle extérieure parcourt les colonnes j, la boucle intérieure les lignes i. Résultats : totaux par vendeur [55, 86, 43, 63], par trimestre [57, 61, 59, 70], meilleure vente 25 (Bob, T4). Le format :<10 aligne à gauche sur 10 caractères, :>5 aligne à droite sur 5."
  },
  "7": {
   "lang": "python",
   "code": "ventes = [\n    [45, 30, 20, 15], [50, 35, 25, 18], [40, 28, 22, 12], [55, 40, 30, 20],\n    [60, 45, 35, 25], [70, 50, 40, 30], [65, 48, 38, 28],\n]\njours = [\"Lundi\", \"Mardi\", \"Mercredi\", \"Jeudi\", \"Vendredi\", \"Samedi\", \"Dimanche\"]\nproduits = [\"Café\", \"Thé\", \"Jus\", \"Sandwich\"]\n\ndef afficher_tableau(ventes, jours, produits):\n    entete = f\"{'':<10}\"\n    for p in produits:\n        entete += f\"{p:>10}\"\n    print(entete)\n    for i in range(len(jours)):\n        ligne = f\"{jours[i]:<10}\"\n        for v in ventes[i]:\n            ligne += f\"{v:>10}\"\n        print(ligne)\n\ndef ventes_jour(ventes, jour):\n    for i in range(len(jours)):\n        if jours[i] == jour:\n            return ventes[i]\n    return \"Jour inconnu\"\n\ndef produit_plus_vendu(ventes, produits):\n    meilleur = 0\n    max_total = -1\n    for j in range(len(produits)):\n        total = 0\n        for i in range(len(ventes)):\n            total += ventes[i][j]\n        if total > max_total:      # > : le premier gagne en cas d'égalité\n            max_total = total\n            meilleur = j\n    return produits[meilleur]\n\ndef jour_meilleure_vente(ventes, jours):\n    meilleur = 0\n    max_total = -1\n    for i in range(len(ventes)):\n        total = 0\n        for v in ventes[i]:\n            total += v\n        if total > max_total:\n            max_total = total\n            meilleur = i\n    return jours[meilleur]\n\ndef ajouter_vente(ventes, jour, produit, quantite):\n    if jour not in jours or produit not in produits:\n        print(\"Erreur : jour/produit invalide\")\n    elif quantite <= 0:\n        print(\"Quantité invalide\")\n    else:\n        i = jours.index(jour)\n        j = produits.index(produit)\n        ventes[i][j] += quantite\n\nafficher_tableau(ventes, jours, produits)\nprint(ventes_jour(ventes, \"Mardi\"))        # [50, 35, 25, 18]\nprint(ventes_jour(ventes, \"Funday\"))       # Jour inconnu\nprint(produit_plus_vendu(ventes, produits))  # Café\nprint(jour_meilleure_vente(ventes, jours))   # Samedi\najouter_vente(ventes, \"Lundi\", \"Thé\", 5)\nprint(ventes[0])                           # [45, 35, 20, 15]\najouter_vente(ventes, \"Lundi\", \"Pizza\", 3)  # Erreur : jour/produit invalide\najouter_vente(ventes, \"Lundi\", \"Café\", -2)  # Quantité invalide",
   "explain": "Chaque fonction parcourt la matrice dans le bon sens : par colonne pour un produit, par ligne pour un jour. index() donne la position d’un jour ou d’un produit dans sa liste, ce qui permet de trouver la case à modifier. Café est le plus vendu (385) et Samedi le meilleur jour (190)."
  }
 },
 "algorithmique-3:tantque": {
  "2": {
   "lang": "algo",
   "code": "s ← 0\ni ← 1\nTantQue i <= 10 Faire\n   s ← s + i\n   i ← i + 1\nFinTantQue\nÉcrire(\"Somme : \", s)",
   "explain": "Avec TantQue, on initialise le compteur avant la boucle et on l’augmente soi-même à la fin de chaque tour. Résultat : 55."
  },
  "3": {
   "lang": "algo",
   "code": "s ← 0\ni ← 1\nRépéter\n   s ← s + i\n   i ← i + 1\nJusqu’à i > 10\nÉcrire(\"Somme : \", s)",
   "explain": "La condition de Répéter est une condition d’arrêt : on s’arrête quand i dépasse 10. C’est l’inverse de la condition du TantQue (i <= 10)."
  },
  "5": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\ni ← 1\nTantQue i <= 10 Faire\n   Écrire(n, \" x \", i, \" = \", n * i)\n   i ← i + 1\nFinTantQue",
   "explain": "Le compteur i va de 1 à 10 ; à chaque tour on affiche une ligne de la table."
  },
  "6": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\ni ← 1\nRépéter\n   Écrire(n, \" x \", i, \" = \", n * i)\n   i ← i + 1\nJusqu’à i > 10",
   "explain": "Même boucle, mais la condition est testée à la fin : on s’arrête quand i devient 11."
  },
  "7": {
   "lang": "algo",
   "code": "i ← 10\nTantQue i >= 0 Faire\n   Écrire(i)\n   i ← i - 1\nFinTantQue",
   "explain": "On part de 10 et on diminue de 1. La condition i >= 0 permet d’afficher aussi le 0."
  },
  "8": {
   "lang": "algo",
   "code": "i ← 10\nRépéter\n   Écrire(i)\n   i ← i - 1\nJusqu’à i < 0",
   "explain": "On s’arrête quand i devient négatif, donc 0 est bien affiché avant l’arrêt."
  },
  "9": {
   "lang": "algo",
   "code": "Répéter\n   Écrire(\"Combien de nombres ?\")\n   Lire(n)\nJusqu’à n > 0\ns ← 0\ni ← 1\nTantQue i <= n Faire\n   Écrire(\"Nombre \", i, \" :\")\n   Lire(x)\n   s ← s + x\n   i ← i + 1\nFinTantQue\nÉcrire(\"Moyenne : \", s / n)",
   "explain": "On redemande n tant qu’il n’est pas positif, pour éviter une division par 0. Ensuite on additionne les n nombres et on divise une seule fois à la fin."
  },
  "11": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nf ← 1\ni ← 1\nRépéter\n   f ← f * i\n   i ← i + 1\nJusqu’à i > n\nÉcrire(n, \"! = \", f)",
   "explain": "La boucle Répéter s’exécute au moins une fois : pour n = 0, on fait f ← 1 * 1 et on obtient bien 0! = 1."
  },
  "14": {
   "lang": "algo",
   "code": "Écrire(\"Nombre de termes :\")\nLire(N)\na ← 0\nb ← 1\ni ← 1\nTantQue i <= N Faire\n   Écrire(a)\n   c ← a + b\n   a ← b\n   b ← c\n   i ← i + 1\nFinTantQue",
   "explain": "Chaque terme est la somme des deux précédents. On garde les deux derniers termes dans a et b ; c sert de variable temporaire pour les décaler. Pour N = 8 : 0 1 1 2 3 5 8 13."
  },
  "16": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\npremier ← n > 1\ni ← 2\nTantQue i * i <= n ET premier Faire\n   Si n MOD i = 0 Alors\n      premier ← Faux\n   FinSi\n   i ← i + 1\nFinTantQue\nSi premier Alors\n   Écrire(n, \" est premier\")\nSinon\n   Écrire(n, \" n'est pas premier\")\nFinSi",
   "explain": "0 et 1 ne sont pas premiers, d’où premier ← n > 1. Il suffit de tester les diviseurs jusqu’à √n (i * i <= n) : si n avait un diviseur plus grand, il en aurait forcément un plus petit. La boucle s’arrête dès qu’un diviseur est trouvé."
  },
  "17": {
   "lang": "algo",
   "code": "secret ← Aléa(1, 100)\nessais ← 0\nRépéter\n   Écrire(\"Votre proposition :\")\n   Lire(x)\n   essais ← essais + 1\n   Si x < secret Alors\n      Écrire(\"Plus grand !\")\n   SinonSi x > secret Alors\n      Écrire(\"Plus petit !\")\n   FinSi\nJusqu’à x = secret\nÉcrire(\"Bravo, trouvé en \", essais, \" essais\")",
   "explain": "Aléa(1, 100) tire un nombre au hasard (random.randint(1, 100) en Python). Répéter convient car il faut au moins un essai ; on s’arrête quand la proposition est égale au secret."
  },
  "18": {
   "lang": "algo",
   "code": "Répéter\n   Écrire(\"1. Calculer la somme\")\n   Écrire(\"2. Calculer la moyenne\")\n   Écrire(\"3. Quitter\")\n   Écrire(\"Votre choix :\")\n   Lire(choix)\n   Si choix = 1 OU choix = 2 Alors\n      Écrire(\"Premier nombre :\")\n      Lire(a)\n      Écrire(\"Deuxième nombre :\")\n      Lire(b)\n      Si choix = 1 Alors\n         Écrire(\"Somme : \", a + b)\n      Sinon\n         Écrire(\"Moyenne : \", (a + b) / 2)\n      FinSi\n   SinonSi choix <> 3 Alors\n      Écrire(\"Choix invalide\")\n   FinSi\nJusqu’à choix = 3\nÉcrire(\"Au revoir\")",
   "explain": "Le menu est réaffiché à chaque tour : Répéter est adapté car il faut l’afficher au moins une fois. On sort seulement quand le choix vaut 3 ; un autre choix affiche « Choix invalide »."
  },
  "19": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un mot :\")\nLire(mot)\nn ← Longueur(mot)\ni ← 1\nj ← n\npalindrome ← Vrai\nTantQue i < j ET palindrome Faire\n   Si Extraire(mot, i, 1) <> Extraire(mot, j, 1) Alors\n      palindrome ← Faux\n   FinSi\n   i ← i + 1\n   j ← j - 1\nFinTantQue\nSi palindrome Alors\n   Écrire(mot, \" est un palindrome\")\nSinon\n   Écrire(mot, \" n'est pas un palindrome\")\nFinSi",
   "explain": "Deux indices : i part du début, j de la fin, et ils se rapprochent. On s’arrête au milieu (i < j) ou dès qu’une paire de lettres diffère."
  },
  "20": {
   "lang": "algo",
   "code": "Écrire(\"Nombre décimal :\")\nLire(n)\nSi n = 0 Alors\n   binaire ← \"0\"\nSinon\n   binaire ← \"\"\n   TantQue n > 0 Faire\n      binaire ← (n MOD 2) + binaire\n      n ← n DIV 2\n   FinTantQue\nFinSi\nÉcrire(\"En binaire : \", binaire)",
   "explain": "On divise par 2 tant que le nombre est positif : chaque reste (0 ou 1) est un chiffre binaire. Les restes arrivent de droite à gauche, donc on ajoute chaque nouveau chiffre devant la chaîne. Exemple : 13 → 1101."
  },
  "21": {
   "lang": "algo",
   "code": "Écrire(\"Nombre positif :\")\nLire(a)\nÉcrire(\"Précision (ex. 0.0001) :\")\nLire(eps)\nSi a = 0 Alors\n   x ← 0\nSinon\n   x ← a\n   Répéter\n      ancien ← x\n      x ← (x + a / x) / 2\n   Jusqu’à Abs(x - ancien) < eps\nFinSi\nÉcrire(\"Racine de \", a, \" ≈ \", x)",
   "explain": "Méthode de Héron : si x est une approximation de √a, alors (x + a / x) / 2 en est une meilleure. On répète jusqu’à ce que deux approximations successives diffèrent de moins que la précision demandée."
  },
  "22": {
   "lang": "algo",
   "code": "Écrire(\"Nombre de lignes :\")\nLire(N)\nPour i ← 1 à N Faire\n   L[i] ← 1\n   Pour j ← i - 1 à 2 Pas -1 Faire\n      L[j] ← L[j] + L[j - 1]\n   FinPour\n   ligne ← \"\"\n   Pour j ← 1 à i Faire\n      ligne ← ligne + L[j] + \" \"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "Chaque nombre est la somme des deux nombres au-dessus de lui. On garde une seule ligne L et on la met à jour en partant de la droite (Pas -1) : ainsi L[j - 1] contient encore l’ancienne valeur quand on calcule L[j]."
  },
  "23": {
   "lang": "algo",
   "code": "Écrire(\"Valeur de x :\")\nLire(x)\nÉcrire(\"Précision (ex. 0.000001) :\")\nLire(eps)\nsomme ← 1\nterme ← 1\nn ← 1\nTantQue Abs(terme) >= eps Faire\n   terme ← terme * x / n\n   somme ← somme + terme\n   n ← n + 1\nFinTantQue\nÉcrire(\"e^\", x, \" ≈ \", somme)",
   "explain": "Série de Taylor : eˣ = 1 + x + x²/2! + x³/3! + … Chaque terme se calcule à partir du précédent (terme ← terme * x / n), sans recalculer puissance et factorielle. On s’arrête quand le terme devient plus petit que la précision."
  },
  "24": {
   "lang": "algo",
   "code": "Écrire(\"Taille du tableau :\")\nLire(N)\nPour i ← 1 à N Faire\n   Lire(T[i])\nFinPour\nRépéter\n   echange ← Faux\n   Pour i ← 1 à N - 1 Faire\n      Si T[i] > T[i + 1] Alors\n         tmp ← T[i]\n         T[i] ← T[i + 1]\n         T[i + 1] ← tmp\n         echange ← Vrai\n      FinSi\n   FinPour\nJusqu’à NON echange\nPour i ← 1 à N Faire\n   Écrire(T[i])\nFinPour",
   "explain": "On compare les voisins deux à deux et on les échange s’ils sont dans le mauvais ordre : à chaque passage, le plus grand « remonte » à la fin comme une bulle. On recommence tant qu’il y a eu au moins un échange ; un passage sans échange signifie que le tableau est trié."
  },
  "25": {
   "lang": "algo",
   "code": "Écrire(\"Taille du tableau trié :\")\nLire(N)\nPour i ← 1 à N Faire\n   Lire(T[i])\nFinPour\nÉcrire(\"Valeur cherchée :\")\nLire(x)\ndebut ← 1\nfin ← N\npos ← 0\nTantQue debut <= fin ET pos = 0 Faire\n   milieu ← (debut + fin) DIV 2\n   Si T[milieu] = x Alors\n      pos ← milieu\n   SinonSi T[milieu] < x Alors\n      debut ← milieu + 1\n   Sinon\n      fin ← milieu - 1\n   FinSi\nFinTantQue\nSi pos = 0 Alors\n   Écrire(x, \" n'est pas dans le tableau\")\nSinon\n   Écrire(x, \" est à la position \", pos)\nFinSi",
   "explain": "Le tableau doit être trié. On regarde la case du milieu : si elle est trop petite, la valeur ne peut être qu’à droite, sinon à gauche. À chaque tour on élimine la moitié du tableau ; si debut dépasse fin, la valeur n’existe pas."
  },
  "26": {
   "lang": "algo",
   "code": "Écrire(\"Taille du tableau :\")\nLire(N)\nPour i ← 1 à N Faire\n   Lire(T[i])\nFinPour\nmaxi ← 0\nPour i ← 1 à N Faire\n   L[i] ← 1\n   Pour j ← 1 à i - 1 Faire\n      Si T[j] < T[i] ET L[j] + 1 > L[i] Alors\n         L[i] ← L[j] + 1\n      FinSi\n   FinPour\n   Si L[i] > maxi Alors\n      maxi ← L[i]\n   FinSi\nFinPour\nÉcrire(\"Longueur : \", maxi)",
   "explain": "L[i] est la longueur de la plus longue sous-séquence croissante qui se termine par T[i]. Pour la calculer, on regarde tous les éléments avant i qui sont plus petits que T[i] et on prolonge la meilleure séquence. Exemple : 10 9 2 5 3 7 101 18 donne 4 (2 3 7 18). Si votre formateur demande des éléments consécutifs, il suffit de compter la longueur de chaque montée et de garder la plus grande."
  },
  "27": {
   "lang": "algo",
   "code": "Écrire(\"Nombre de personnes N :\")\nLire(N)\nÉcrire(\"Pas K :\")\nLire(K)\nPour i ← 1 à N Faire\n   Vivant[i] ← Vrai\nFinPour\nrestants ← N\npos ← 0\nTantQue restants > 1 Faire\n   compte ← 0\n   TantQue compte < K Faire\n      pos ← pos MOD N + 1\n      Si Vivant[pos] Alors\n         compte ← compte + 1\n      FinSi\n   FinTantQue\n   Vivant[pos] ← Faux\n   Écrire(\"Éliminé : \", pos)\n   restants ← restants - 1\nFinTantQue\nPour i ← 1 à N Faire\n   Si Vivant[i] Alors\n      Écrire(\"Survivant : \", i)\n   FinSi\nFinPour",
   "explain": "N personnes sont en cercle et on élimine une personne sur K. Le tableau Vivant indique qui reste. pos MOD N + 1 fait tourner pos de 1 à N puis revient à 1 (le cercle), et on ne compte que les personnes encore vivantes. Exemple : N = 7, K = 3 → éliminés 3, 6, 2, 7, 5, 1 ; survivant 4."
  },
  "28": {
   "lang": "algo",
   "code": "Écrire(\"Numéro de carte :\")\nLire(num)\nsomme ← 0\nrang ← 1\nTantQue num > 0 Faire\n   c ← num MOD 10\n   Si rang MOD 2 = 0 Alors\n      c ← c * 2\n      Si c > 9 Alors\n         c ← c - 9\n      FinSi\n   FinSi\n   somme ← somme + c\n   num ← num DIV 10\n   rang ← rang + 1\nFinTantQue\nSi somme MOD 10 = 0 Alors\n   Écrire(\"Numéro valide\")\nSinon\n   Écrire(\"Numéro invalide\")\nFinSi",
   "explain": "On lit les chiffres de droite à gauche (MOD 10 puis DIV 10). Un chiffre sur deux, à partir du deuxième en partant de la droite, est doublé ; si le double dépasse 9, on lui retire 9. Le numéro est valide si la somme totale est un multiple de 10. Exemple : 79927398713 est valide."
  },
  "29": {
   "lang": "algo",
   "code": "prix ← Aléa(1, 1000)\nessais ← 0\nRépéter\n   Écrire(\"Votre prix :\")\n   Lire(x)\n   essais ← essais + 1\n   Si x < prix Alors\n      Écrire(\"Plus !\")\n   SinonSi x > prix Alors\n      Écrire(\"Moins !\")\n   FinSi\nJusqu’à x = prix OU essais = 10\nSi x = prix Alors\n   Écrire(\"Gagné en \", essais, \" tentatives\")\nSinon\n   Écrire(\"Perdu ! Le prix était \", prix)\nFinSi",
   "explain": "Deux raisons d’arrêter : le prix est trouvé ou les 10 tentatives sont épuisées. Après la boucle, on teste à nouveau x = prix pour savoir laquelle des deux a mis fin au jeu. En procédant par moitiés (500, 250…), on trouve toujours en 10 essais au maximum."
  }
 },
 "algorithmique-3:nvBoucle": {
  "2": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\npremier ← n > 1\ni ← 2\nTantQue i <= Racine(n) ET premier Faire\n   Si n MOD i = 0 Alors\n      premier ← Faux\n   FinSi\n   i ← i + 1\nFinTantQue\nSi premier Alors\n   Écrire(n, \" est premier\")\nSinon\n   Écrire(n, \" n'est pas premier\")\nFinSi",
   "explain": "premier ← n > 1 écarte 0 et 1. On cherche un diviseur de 2 à √n ; dès qu’on en trouve un, le nombre n’est pas premier et la boucle s’arrête."
  },
  "3": {
   "lang": "algo",
   "code": "Écrire(\"Combien de notes ?\")\nLire(n)\ns ← 0\nPour i ← 1 à n Faire\n   Écrire(\"Note \", i, \" :\")\n   Lire(note)\n   s ← s + note\nFinPour\nSi n > 0 Alors\n   Écrire(\"Moyenne : \", s / n)\nFinSi",
   "explain": "La boucle Pour convient car le nombre de notes est connu avant la boucle. Le test n > 0 évite une division par zéro."
  },
  "4": {
   "lang": "algo",
   "code": "progression ← 0\nTantQue progression < 100 Faire\n   progression ← progression + 10\n   Écrire(\"Téléchargement : \", progression, \" %\")\nFinTantQue\nÉcrire(\"Téléchargement terminé\")",
   "explain": "La boucle tourne tant que la progression n’a pas atteint 100 : 10 tours, de 10 % à 100 %."
  },
  "5": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\n// 1. nombre de chiffres\nnb ← 0\nx ← n\nRépéter\n   nb ← nb + 1\n   x ← x DIV 10\nJusqu’à x = 0\n// 2. somme des chiffres à la puissance nb\ns ← 0\nx ← n\nTantQue x > 0 Faire\n   c ← x MOD 10\n   s ← s + c ^ nb\n   x ← x DIV 10\nFinTantQue\nSi s = n Alors\n   Écrire(n, \" est un nombre d'Armstrong\")\nSinon\n   Écrire(n, \" n'est pas un nombre d'Armstrong\")\nFinSi",
   "explain": "Deux parcours des chiffres : le premier les compte, le second additionne chaque chiffre puissance ce nombre. On travaille sur une copie x pour garder n intact et pouvoir le comparer à la fin. Exemples : 153, 370, 9474 (4 chiffres) sont des nombres d’Armstrong."
  },
  "7": {
   "lang": "algo",
   "code": "nb5 ← 0\nÉcrire(\"Entier (0 pour finir) :\")\nLire(x)\nTantQue x <> 0 Faire\n   Si x = 5 Alors\n      nb5 ← nb5 + 1\n   FinSi\n   Lire(x)\nFinTantQue\nÉcrire(\"Le nombre 5 a été saisi \", nb5, \" fois\")",
   "explain": "On lit une première valeur avant la boucle, puis la suivante à la fin de chaque tour : ainsi le 0 final n’est jamais traité."
  },
  "8": {
   "lang": "algo",
   "code": "sp ← 0\nsi ← 0\nPour k ← 1 à 10 Faire\n   Lire(x)\n   Si x MOD 2 = 0 Alors\n      sp ← sp + x\n   Sinon\n      si ← si + x\n   FinSi\nFinPour\nÉcrire(\"Résultat : \", sp - si)",
   "explain": "Deux accumulateurs : un pour les pairs, un pour les impairs. On fait la soustraction une seule fois à la fin. Avec l’exemple : 20 − 22 = −2."
  },
  "9": {
   "lang": "algo",
   "code": "Lire(n)\nPour i ← 1 à n Faire\n   ligne ← \"\"\n   Pour j ← 1 à i Faire\n      ligne ← ligne + \"*\"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "La ligne i contient i étoiles : la boucle intérieure va de 1 à i."
  },
  "10": {
   "lang": "algo",
   "code": "Lire(n)\nPour i ← n à 1 Pas -1 Faire\n   ligne ← \"\"\n   Pour j ← 1 à i Faire\n      ligne ← ligne + \"*\"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "Même boucle intérieure, mais la boucle extérieure descend de n à 1 (Pas -1)."
  },
  "11": {
   "lang": "algo",
   "code": "Lire(n)\nPour i ← 1 à n Faire\n   ligne ← \"\"\n   Pour j ← 1 à n - i Faire\n      ligne ← ligne + \" \"\n   FinPour\n   Pour j ← 1 à 2 * i - 1 Faire\n      ligne ← ligne + \"*\"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "Chaque ligne i a deux parties : n − i espaces pour centrer, puis 2i − 1 étoiles (1, 3, 5, 7…)."
  },
  "12": {
   "lang": "algo",
   "code": "Lire(n)\nPour i ← 1 à n Faire\n   ligne ← \"\"\n   Pour j ← 1 à n Faire\n      ligne ← ligne + \"*\"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "n lignes de n étoiles : les deux boucles vont de 1 à n."
  },
  "13": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nx ← n\ninverse ← 0\nTantQue x > 0 Faire\n   inverse ← inverse * 10 + x MOD 10\n   x ← x DIV 10\nFinTantQue\nSi inverse = n Alors\n   Écrire(n, \" est un palindrome\")\nSinon\n   Écrire(n, \" n'est pas un palindrome\")\nFinSi",
   "explain": "On construit le nombre à l’envers : à chaque tour, on prend le dernier chiffre (MOD 10) et on le place à droite de inverse (inverse * 10 + chiffre). Le nombre est un palindrome s’il est égal à son inverse."
  }
 },
 "algorithmique-5:pour": {
  "0": {
   "lang": "algo",
   "code": "Lire(N)\nLire(M)\nSi N < M Alors\n   petit ← N\nSinon\n   petit ← M\nFinSi\npgcd ← 1\nPour i ← 1 à petit Faire\n   Si N MOD i = 0 ET M MOD i = 0 Alors\n      pgcd ← i\n   FinSi\nFinPour\nÉcrire(\"PGCD = \", pgcd)",
   "explain": "Un diviseur commun ne peut pas dépasser le plus petit des deux nombres. On les teste tous de 1 à petit : le dernier diviseur commun trouvé est le plus grand. Exemple : PGCD(24, 36) = 12."
  },
  "1": {
   "lang": "algo",
   "code": "Lire(N)\nLire(M)\nppcm ← 0\nPour i ← 1 à M Faire\n   Si ppcm = 0 ET (N * i) MOD M = 0 Alors\n      ppcm ← N * i\n   FinSi\nFinPour\nÉcrire(\"PPCM = \", ppcm)",
   "explain": "On essaie les multiples de N (N, 2N, 3N…) et on garde le premier qui est aussi divisible par M ; au plus tard N × M convient, d’où la boucle jusqu’à M. Autre méthode : PPCM = N × M / PGCD. Exemple : PPCM(4, 6) = 12."
  },
  "2": {
   "lang": "algo",
   "code": "Lire(N)\nnbDiv ← 0\nPour i ← 1 à N Faire\n   Si N MOD i = 0 Alors\n      nbDiv ← nbDiv + 1\n   FinSi\nFinPour\nSi nbDiv = 2 Alors\n   Écrire(N, \" est premier\")\nSinon\n   Écrire(N, \" n'est pas premier\")\nFinSi",
   "explain": "Avec une boucle Pour, on compte tous les diviseurs de 1 à N. Un nombre premier a exactement deux diviseurs : 1 et lui-même (1 n’en a qu’un, il n’est donc pas premier)."
  },
  "3": {
   "lang": "algo",
   "code": "Répéter\n   Lire(N)\nJusqu’à N > 1\ns ← 0\nPour i ← 1 à N - 1 Faire\n   Si N MOD i = 0 Alors\n      s ← s + i\n   FinSi\nFinPour\nSi N MOD s = 0 Alors\n   Écrire(N, \" est divisible par la somme de ses diviseurs (\", s, \")\")\nSinon\n   Écrire(N, \" n'est pas divisible par la somme de ses diviseurs (\", s, \")\")\nFinSi",
   "explain": "On additionne les diviseurs de 1 à N − 1, puis on teste N MOD s. On demande N > 1, car pour N = 1 la somme vaudrait 0 et la division serait impossible. Exemples : 6 (1 + 2 + 3 = 6) est divisible ; 12 (somme 16) ne l’est pas."
  },
  "4": {
   "lang": "algo",
   "code": "Lire(N)\nx ← Abs(N)\nnb ← 0\nRépéter\n   nb ← nb + 1\n   x ← x DIV 10\nJusqu’à x = 0\nÉcrire(N, \" a \", nb, \" chiffre(s)\")",
   "explain": "On ne connaît pas le nombre de tours à l’avance, donc une boucle Pour ne convient pas : on divise par 10 jusqu’à arriver à 0. Répéter garantit au moins un tour, pour que 0 compte bien 1 chiffre."
  },
  "5": {
   "lang": "algo",
   "code": "Lire(N)\nx ← N\ninverse ← 0\nTantQue x > 0 Faire\n   inverse ← inverse * 10 + x MOD 10\n   x ← x DIV 10\nFinTantQue\nÉcrire(\"Inverse : \", inverse)",
   "explain": "x MOD 10 donne le dernier chiffre et x DIV 10 l’enlève. Chaque chiffre est ajouté à droite de inverse, qui est d’abord multiplié par 10. 137 → 7 → 73 → 731."
  },
  "6": {
   "lang": "algo",
   "code": "s ← 0\nPour i ← 1 à 20 Faire\n   Lire(x)\n   s ← s + x\nFinPour\nÉcrire(\"Moyenne : \", s / 20)",
   "explain": "On additionne les 20 valeurs au fur et à mesure, puis on divise par 20 après la boucle."
  },
  "7": {
   "lang": "algo",
   "code": "Lire(x)\ns ← x\nmax ← x\nmin ← x\nPour i ← 2 à 20 Faire\n   Lire(x)\n   s ← s + x\n   Si x > max Alors\n      max ← x\n   FinSi\n   Si x < min Alors\n      min ← x\n   FinSi\nFinPour\nÉcrire(\"Moyenne : \", s / 20)\nÉcrire(\"Maximum : \", max)\nÉcrire(\"Minimum : \", min)",
   "explain": "La première valeur est lue avant la boucle pour initialiser max et min avec une vraie valeur ; la boucle traite ensuite les 19 autres."
  },
  "8": {
   "lang": "algo",
   "code": "Lire(x)\ns ← x\nmax ← x\nmin ← x\nnbMax ← 1\nnbMin ← 1\nPour i ← 2 à 50 Faire\n   Lire(x)\n   s ← s + x\n   Si x > max Alors\n      max ← x\n      nbMax ← 1\n   SinonSi x = max Alors\n      nbMax ← nbMax + 1\n   FinSi\n   Si x < min Alors\n      min ← x\n      nbMin ← 1\n   SinonSi x = min Alors\n      nbMin ← nbMin + 1\n   FinSi\nFinPour\nÉcrire(\"Moyenne : \", s / 50)\nÉcrire(\"Maximum : \", max, \" (\", nbMax, \" fois)\")\nÉcrire(\"Minimum : \", min, \" (\", nbMin, \" fois)\")",
   "explain": "Quand on trouve un nouveau maximum, son compteur repart à 1 ; quand la valeur est égale au maximum actuel, on augmente le compteur. Même principe pour le minimum."
  },
  "9": {
   "lang": "algo",
   "code": "Lire(x)\ns ← x\nmax ← x\nmin ← x\npremPos ← 1\ndernPos ← 1\nPour i ← 2 à 50 Faire\n   Lire(x)\n   s ← s + x\n   Si x > max Alors\n      max ← x\n      premPos ← i\n      dernPos ← i\n   SinonSi x = max Alors\n      dernPos ← i\n   FinSi\n   Si x < min Alors\n      min ← x\n   FinSi\nFinPour\nÉcrire(\"Moyenne : \", s / 50)\nÉcrire(\"Maximum : \", max, \", minimum : \", min)\nÉcrire(\"Première position du maximum : \", premPos)\nÉcrire(\"Dernière position du maximum : \", dernPos)",
   "explain": "Un nouveau maximum remet les deux positions à i. Une valeur égale au maximum ne change que la dernière position : la première reste celle où le maximum est apparu pour la première fois."
  }
 },
 "algorithmique-5:repetitives1": {
  "0": {
   "lang": "algo",
   "code": "Écrire(\"Entrez n :\")\nLire(n)\ns ← 0\nPour i ← 1 à n Faire\n   s ← s + i\nFinPour\nÉcrire(\"Somme des \", n, \" premiers entiers : \", s)",
   "explain": "Un accumulateur s qui reçoit 1, puis 2, … jusqu’à n. Vérification : la somme vaut aussi n × (n + 1) / 2, soit 55 pour n = 10."
  },
  "3": {
   "lang": "algo",
   "code": "Répéter\n   Écrire(\"Entrez un nombre entre 10 et 20 :\")\n   Lire(n)\n   Si n > 20 Alors\n      Écrire(\"Plus petit !\")\n   SinonSi n < 10 Alors\n      Écrire(\"Plus grand !\")\n   FinSi\nJusqu’à n >= 10 ET n <= 20\nÉcrire(\"Merci !\")",
   "explain": "Le message est affiché à l’intérieur de la boucle, juste après la saisie ; la boucle s’arrête quand le nombre est dans l’intervalle."
  },
  "4": {
   "lang": "algo",
   "code": "Écrire(\"Nombre de départ :\")\nLire(n)\nPour i ← n + 1 à n + 10 Faire\n   Écrire(i)\nFinPour",
   "explain": "La boucle commence à n + 1 (le nombre suivant) et s’arrête à n + 10 : exactement dix nombres."
  },
  "5": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nPour i ← 1 à 10 Faire\n   Écrire(n, \" * \", i, \" = \", n * i)\nFinPour",
   "explain": "Une ligne par valeur de i, de 1 à 10."
  },
  "6": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nf ← 1\nPour i ← 2 à n Faire\n   f ← f * i\nFinPour\nÉcrire(n, \"! = \", f)",
   "explain": "f commence à 1 et est multiplié par 2, 3, …, n. Pour 0 et 1, la boucle ne tourne pas et le résultat est bien 1. 8! = 40320."
  },
  "7": {
   "lang": "algo",
   "code": "Écrire(\"Entrer le nombre numéro 1 :\")\nLire(x)\nmax ← x\nPour i ← 2 à 20 Faire\n   Écrire(\"Entrer le nombre numéro \", i, \" :\")\n   Lire(x)\n   Si x > max Alors\n      max ← x\n   FinSi\nFinPour\nÉcrire(\"Le plus grand de ces nombres est : \", max)",
   "explain": "Le premier nombre est lu à part pour initialiser max avec une vraie valeur ; les 19 suivants sont comparés à max."
  },
  "9": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un entier :\")\nLire(n)\npremier ← n > 1\nd ← 2\nTantQue d * d <= n ET premier Faire\n   Si n MOD d = 0 Alors\n      premier ← Faux\n   FinSi\n   d ← d + 1\nFinTantQue\nSi premier Alors\n   Écrire(n, \" est premier\")\nSinon\n   Écrire(n, \" n'est pas premier\")\nFinSi",
   "explain": "On cherche un diviseur entre 2 et √n ; la boucle s’arrête dès qu’on en trouve un. 0 et 1 ne sont pas premiers."
  },
  "10": {
   "lang": "algo",
   "code": "s ← 0\nnb ← 0\nÉcrire(\"Entier (négatif pour finir) :\")\nLire(x)\nTantQue x >= 0 Faire\n   s ← s + x\n   nb ← nb + 1\n   Lire(x)\nFinTantQue\nÉcrire(\"Moyenne : \", s / nb)",
   "explain": "Le nombre négatif sert seulement à arrêter : il est lu en fin de tour et n’est jamais additionné. nb compte les valeurs valides pour la division."
  },
  "11": {
   "lang": "algo",
   "code": "Lire(prec)\nnb ← 1\nLire(x)\nTantQue x > prec Faire\n   nb ← nb + 1\n   prec ← x\n   Lire(x)\nFinTantQue\nÉcrire(nb, \" valeurs croissantes ont été lues\")",
   "explain": "On garde la valeur précédente dans prec. Tant que la nouvelle valeur est plus grande, la suite reste croissante ; la première valeur qui ne l’est pas arrête la boucle et n’est pas comptée."
  },
  "12": {
   "lang": "algo",
   "code": "Lire(a)\nLire(b)\nÉcrire(a)\nÉcrire(b)\nLire(c)\nTantQue c = a + b Faire\n   Écrire(c)\n   a ← b\n   b ← c\n   Lire(c)\nFinTantQue",
   "explain": "On garde toujours les deux derniers nombres dans a et b. Après chaque nombre correct, on les décale (a prend b, b prend c) avant de lire le suivant."
  },
  "13": {
   "lang": "algo",
   "code": "Écrire(\"Valeur de n :\")\nLire(n)\ne ← 1\nf ← 1\nPour i ← 1 à n Faire\n   f ← f * i\n   e ← e + 1 / f\nFinPour\nÉcrire(\"e ≈ \", e)",
   "explain": "f contient i! : on le met à jour à chaque tour (f ← f * i) au lieu de recalculer toute la factorielle. Avec n = 10, on obtient déjà e ≈ 2.7183."
  },
  "14": {
   "lang": "algo",
   "code": "Écrire(\"Valeur de x :\")\nLire(x)\nÉcrire(\"Nombre de termes :\")\nLire(n)\nterme ← x\ns ← x\nPour k ← 1 à n - 1 Faire\n   terme ← -terme * x * x / ((2 * k) * (2 * k + 1))\n   s ← s + terme\nFinPour\nÉcrire(\"Résultat : \", s)",
   "explain": "Chaque terme se déduit du précédent : on multiplie par x², on divise par les deux entiers suivants de la factorielle (2k et 2k + 1) et on change le signe. Pour x = 1 et 10 termes, on obtient 0.8415, la valeur de sin 1."
  },
  "15": {
   "lang": "algo",
   "code": "Répéter\n   Écrire(\"Entier strictement positif :\")\n   Lire(n)\nJusqu’à n > 0\nTantQue n > 9 Faire\n   s ← 0\n   TantQue n > 0 Faire\n      s ← s + n MOD 10\n      n ← n DIV 10\n   FinTantQue\n   Écrire(s)\n   n ← s\nFinTantQue\nÉcrire(\"Résultat final : \", n)",
   "explain": "La boucle intérieure calcule la somme des chiffres ; la boucle extérieure recommence avec cette somme tant qu’elle a plus d’un chiffre. Exemple : 9875 → 29 → 11 → 2."
  }
 },
 "algorithmique-5:repetitives2": {
  "0": {
   "lang": "algo",
   "code": "Pour i ← 1 à 10 Faire\n   ligne ← \"\"\n   Pour j ← 1 à 19 Faire\n      ligne ← ligne + \"*\"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "10 lignes (boucle extérieure), chacune de 19 étoiles (boucle intérieure)."
  },
  "1": {
   "lang": "algo",
   "code": "Pour i ← 0 à 9 Faire\n   ligne ← \"\"\n   Pour j ← 1 à i Faire\n      ligne ← ligne + \" \"\n   FinPour\n   Pour j ← 1 à 19 - 2 * i Faire\n      ligne ← ligne + \"*\"\n   FinPour\n   Pour j ← 1 à i Faire\n      ligne ← ligne + \" \"\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "À la ligne i (de 0 à 9), il y a i espaces, puis 19 − 2i étoiles, puis i espaces : i + (19 − 2i) + i = 19 caractères. Le nombre d’étoiles diminue de 2 à chaque ligne : 19, 17, …, 1."
  },
  "2": {
   "lang": "algo",
   "code": "Écrire(\"Valeur de n :\")\nLire(n)\na ← 0\nb ← 1\nPour i ← 2 à n Faire\n   c ← a + b\n   a ← b\n   b ← c\nFinPour\nSi n = 0 Alors\n   Écrire(\"U0 = 0\")\nSinon\n   Écrire(\"U\", n, \" = \", b)\nFinSi",
   "explain": "On n’a besoin que des deux derniers termes : a = Uᵢ₋₂ et b = Uᵢ₋₁. À chaque tour, on calcule le suivant puis on décale. Pour n = 1, la boucle ne tourne pas et b vaut bien 1. Exemple : U₁₀ = 55."
  }
 },
 "algorithmique-5:sablier": {
  "1": {
   "lang": "algo",
   "code": "Répéter\n   Écrire(\"Deux entiers strictement positifs :\")\n   Lire(a)\n   Lire(b)\nJusqu’à a > 0 ET b > 0\nsa ← 0\nPour d ← 1 à a - 1 Faire\n   Si a MOD d = 0 Alors\n      sa ← sa + d\n   FinSi\nFinPour\nsb ← 0\nPour d ← 1 à b - 1 Faire\n   Si b MOD d = 0 Alors\n      sb ← sb + d\n   FinSi\nFinPour\nSi sa = b ET sb = a Alors\n   Écrire(a, \" et \", b, \" sont amis\")\nSinon\n   Écrire(a, \" et \", b, \" ne sont pas amis\")\nFinSi",
   "explain": "Les diviseurs stricts de a sont ceux de 1 à a − 1. On calcule les deux sommes avec la même boucle que pour les nombres parfaits, puis on vérifie les deux conditions à la fois (ET)."
  },
  "3": {
   "lang": "algo",
   "code": "Répéter\n   Écrire(\"Donner la taille paire :\")\n   Lire(N)\nJusqu’à N MOD 2 = 0 ET N > 0\nh ← N DIV 2\n// Partie haute : (h - i) espaces, /, (i - 1) espaces, |, (i - 1) espaces, \\\nPour i ← 1 à h Faire\n   ligne ← \"\"\n   Pour j ← 1 à h - i Faire\n      ligne ← ligne + \" \"\n   FinPour\n   ligne ← ligne + \"/\"\n   Pour j ← 1 à i - 1 Faire\n      ligne ← ligne + \" \"\n   FinPour\n   ligne ← ligne + \"|\"\n   Pour j ← 1 à i - 1 Faire\n      ligne ← ligne + \" \"\n   FinPour\n   ligne ← ligne + \"\\\"\n   Écrire(ligne)\nFinPour\n// Ligne du milieu : h tirets, un espace, h tirets\nligne ← \"\"\nPour j ← 1 à h Faire\n   ligne ← ligne + \"-\"\nFinPour\nligne ← ligne + \" \"\nPour j ← 1 à h Faire\n   ligne ← ligne + \"-\"\nFinPour\nÉcrire(ligne)\n// Partie basse : mêmes espaces en remontant, avec \\ puis /\nPour i ← h à 1 Pas -1 Faire\n   ligne ← \"\"\n   Pour j ← 1 à h - i Faire\n      ligne ← ligne + \" \"\n   FinPour\n   ligne ← ligne + \"\\\"\n   Pour j ← 1 à i - 1 Faire\n      ligne ← ligne + \" \"\n   FinPour\n   ligne ← ligne + \"|\"\n   Pour j ← 1 à i - 1 Faire\n      ligne ← ligne + \" \"\n   FinPour\n   ligne ← ligne + \"/\"\n   Écrire(ligne)\nFinPour",
   "explain": "Avec h = N / 2, la ligne i de la partie haute contient h − i espaces, « / », i − 1 espaces, « | », i − 1 espaces et « \\ ». La partie basse est la même figure parcourue de h à 1, avec les deux barres obliques inversées. Ici chaque ligne est construite dans une chaîne ; avec la notation du sablier, on peut aussi utiliser Écrire sans retour à la ligne puis RetourLigne."
  },
  "4": {
   "lang": "algo",
   "code": "Lire(a)\nLire(b)\nTantQue b <> 0 Faire\n   r ← a MOD b\n   a ← b\n   b ← r\nFinTantQue\nÉcrire(\"PGCD = \", a)",
   "explain": "Algorithme d’Euclide : on remplace (a, b) par (b, a MOD b) jusqu’à ce que le reste soit nul ; le PGCD est alors a. (15, 10) → (10, 5) → (5, 0) : PGCD = 5."
  },
  "5": {
   "lang": "algo",
   "code": "Lire(N)\nPour i ← 1 à N Faire\n   ligne ← \"\"\n   Pour j ← 1 à i Faire\n      ligne ← ligne + i\n   FinPour\n   Écrire(ligne)\nFinPour",
   "explain": "Comme le triangle d’étoiles, mais on écrit le numéro de la ligne i au lieu d’une étoile, i fois."
  }
 },
 "python-1:boucles": {
  "2": {
   "lang": "python",
   "code": "a = int(input(\"Premier entier : \"))\nb = int(input(\"Deuxième entier : \"))\nwhile a <= 0 or b <= 0:\n    print(\"Les deux entiers doivent être strictement positifs.\")\n    a = int(input(\"Premier entier : \"))\n    b = int(input(\"Deuxième entier : \"))\n\nwhile a != b:\n    if a > b:\n        a = a - b\n    else:\n        b = b - a\n\nprint(\"PGCD :\", a)",
   "explain": "Si d divise a et b, il divise aussi a − b : remplacer le plus grand par la différence ne change pas le PGCD. Les valeurs diminuent jusqu’à devenir égales, et cette valeur commune est le PGCD. 84 et 30 → 54, 30 → 24, 30 → 24, 6 → … → 6, 6."
  },
  "3": {
   "lang": "python",
   "code": "n = int(input(\"Entier strictement positif : \"))\n\nrang = 1\nsomme_impairs = 0\nsomme_pairs = 0\nwhile n > 0:\n    chiffre = n % 10\n    if rang % 2 == 1:\n        somme_impairs += chiffre\n    else:\n        somme_pairs += chiffre\n    n = n // 10\n    rang += 1\n\nprint(\"Différence :\", somme_impairs - somme_pairs)\nprint(\"Sommes :\", somme_impairs, somme_pairs)",
   "explain": "n % 10 donne le chiffre des unités et n // 10 le retire : on lit donc les chiffres de droite à gauche, dans l’ordre des rangs 1, 2, 3… Pour 58342 : rangs impairs 2 + 3 + 5 = 10, rangs pairs 4 + 8 = 12."
  },
  "4": {
   "lang": "python",
   "code": "n = int(input(\"Entier positif : \"))\n\ncroissant = True\ndroite = n % 10      # chiffre des unités\nn = n // 10\nwhile n > 0 and croissant:\n    gauche = n % 10\n    if gauche >= droite:\n        croissant = False\n    droite = gauche\n    n = n // 10\n\nprint(\"Chiffres croissants :\", croissant)",
   "explain": "On lit les chiffres de droite à gauche : chaque nouveau chiffre (à gauche) doit être strictement plus petit que celui qu’on vient de lire (à droite). Un seul chiffre ne laisse aucune comparaison, donc le résultat reste True."
  },
  "5": {
   "lang": "python",
   "code": "n = int(input(\"Entier positif : \"))\n\nremplacements = 0\nwhile n >= 10:\n    somme = 0\n    while n > 0:\n        somme += n % 10\n        n = n // 10\n    n = somme\n    remplacements += 1\n\nprint(\"Chiffre final :\", n)\nprint(\"Remplacements :\", remplacements)",
   "explain": "La boucle intérieure calcule la somme des chiffres ; la boucle extérieure recommence tant que le résultat a au moins deux chiffres (n >= 10). 9875 → 29 → 11 → 2 : trois remplacements."
  },
  "6": {
   "lang": "python",
   "code": "SECRET = 42\nessais = 0\nincorrects = 0\ndistance_prec = -1\ngagne = False\n\nfor essai in range(1, 6):\n    x = int(input(\"Votre proposition : \"))\n    essais += 1\n    if x == SECRET:\n        gagne = True\n        break\n    incorrects += 1\n    distance = abs(x - SECRET)\n    if distance_prec == -1:\n        print(f\"Essai {essai} : distance {distance}\")\n    elif distance < distance_prec:\n        print(f\"Essai {essai} : plus proche\")\n    elif distance > distance_prec:\n        print(f\"Essai {essai} : plus loin\")\n    else:\n        print(f\"Essai {essai} : même distance\")\n    distance_prec = distance\n\nif gagne:\n    print(f\"Gagné en {essais} essais\")\nelse:\n    print(\"Perdu ! Le nombre était\", SECRET)\nprint(\"Essais incorrects :\", incorrects)",
   "explain": "break arrête la boucle dès la bonne réponse. distance_prec garde la distance de l’erreur précédente ; -1 signifie « pas encore d’erreur », ce qui distingue la première erreur des suivantes."
  },
  "8": {
   "lang": "python",
   "code": "n = int(input(\"N : \"))\nwhile n <= 0:\n    n = int(input(\"N doit être > 0 : \"))\n\nproduit = 1\nretenues = 0\nfor i in range(n):\n    x = int(input(f\"Valeur {i + 1} : \"))\n    if x <= 0:\n        continue\n    produit *= x\n    retenues += 1\n\nif retenues == 0:\n    print(\"Aucun produit défini\")\nelse:\n    print(\"Produit :\", produit)\n    print(\"Valeurs retenues :\", retenues)",
   "explain": "continue passe directement au tour suivant : les valeurs nulles ou négatives ne sont ni multipliées ni comptées. Le produit commence à 1 ; si aucune valeur n’est retenue, il n’a pas de sens, d’où le message."
  }
 },
 "algorithmique-1:affectation": {
  "6": {
   "lang": "algo",
   "code": "// 1. Entrées : temps (en heures) et vitesse moyenne (en km/h)\n//    Sortie : distance parcourue (en km)\n// 2. Formule : distance = vitesse × temps\n// 3. Affectations :\nLire(temps)\nLire(vitesse)\ndistance ← vitesse * temps\nÉcrire(\"Distance parcourue : \", distance, \" km\")",
   "explain": "Analyser un problème, c’est séparer ce qu’on connaît (les entrées), ce qu’on cherche (la sortie) et la formule qui relie les deux. Attention aux unités : si la vitesse est en km/h, le temps doit être en heures. Exemple : 2,5 h à 80 km/h → 200 km."
  },
  "9": {
   "lang": "algo",
   "code": "Lire(prixInitial)\nremise ← prixInitial * 15 / 100\nprixFinal ← prixInitial - remise\nÉcrire(\"Prix après remise : \", prixFinal)",
   "explain": "On calcule d’abord le montant de la remise (15 % du prix), puis on le soustrait. En une seule ligne : prixFinal ← prixInitial * 0.85. Exemple : 200 € → 170 €."
  },
  "10": {
   "lang": "algo",
   "code": "Lire(longueur)\nLire(largeur)\nperimetre ← 2 * (longueur + largeur)\naire ← longueur * largeur\nÉcrire(\"Périmètre : \", perimetre)\nÉcrire(\"Aire : \", aire)",
   "explain": "Deux formules indépendantes : périmètre = 2 × (L + l) et aire = L × l. Les parenthèses sont indispensables dans le périmètre. Exemple : 8 et 5 → périmètre 26, aire 40."
  },
  "11": {
   "lang": "algo",
   "code": "Constante TAUX = 1.08\nLire(euros)\ndollars ← euros * TAUX\nÉcrire(euros, \" € = \", dollars, \" $\")",
   "explain": "Le taux de change ne change pas pendant le programme : on le déclare comme constante. Pour passer d’euros en dollars, on multiplie par le taux. Exemple : 50 € = 54 $."
  },
  "13": {
   "lang": "algo",
   "code": "// 1. Entrées : ancien prix (80) et nouveau prix (100)\n//    Sortie : pourcentage d'augmentation\n//    Formule : (nouveau - ancien) / ancien × 100\n// 2. Affectations :\nancienPrix ← 80\nnouveauPrix ← 100\naugmentation ← nouveauPrix - ancienPrix\npourcentage ← augmentation / ancienPrix * 100\nÉcrire(\"Augmentation : \", pourcentage, \" %\")",
   "explain": "Le pourcentage se calcule toujours par rapport à la valeur de départ (80) et non à la valeur d’arrivée : 20 / 80 × 100 = 25 %."
  },
  "14": {
   "lang": "algo",
   "code": "Constante PI = 3.14159\nLire(r)\nLire(h)\nvolume ← PI * r * r * h\nÉcrire(\"Volume : \", volume)",
   "explain": "r² s’écrit r * r (ou r ^ 2). Exemple : r = 2, h = 5 → V ≈ 62,83."
  },
  "15": {
   "lang": "algo",
   "code": "Lire(x1, y1)\nLire(x2, y2)\ndx ← x2 - x1\ndy ← y2 - y1\nd ← Racine(dx * dx + dy * dy)\nÉcrire(\"Distance AB = \", d)",
   "explain": "On calcule d’abord les écarts dx et dy, ce qui rend la formule plus lisible, puis la racine carrée de dx² + dy². Exemple : A(1, 2) et B(4, 6) → dx = 3, dy = 4, d = 5."
  },
  "17": {
   "lang": "algo",
   "code": "conso ← 250\n// 100 premiers kWh à 0,15 €\ntranche1 ← 100 * 0.15\n// le reste (250 - 100 = 150 kWh) à 0,12 €\ntranche2 ← (conso - 100) * 0.12\nfacture ← tranche1 + tranche2\nÉcrire(\"Facture : \", facture, \" €\")",
   "explain": "Le prix change selon la tranche : seuls les kWh au-delà de 100 sont facturés 0,12 €. 100 × 0,15 = 15 € et 150 × 0,12 = 18 €, soit 33 € au total."
  },
  "18": {
   "lang": "algo",
   "code": "Lire(poids)\nLire(taille)\nimc ← poids / (taille * taille)\nÉcrire(\"IMC : \", imc)",
   "explain": "La taille doit être en mètres. Les parenthèses autour de taille * taille sont obligatoires : sans elles, on diviserait par la taille puis on multiplierait par la taille. Exemple : 70 kg et 1,75 m → IMC ≈ 22,86."
  },
  "19": {
   "lang": "algo",
   "code": "// Temps de chaque étape en minutes : distance / vitesse × 60\nt1 ← 120 * 60 / 90\nt2 ← 50 * 60 / 50\nt3 ← 30 * 60 / 30\ntotal ← t1 + t2 + t3\nheures ← Ent(total / 60)\nminutes ← total - heures * 60\nÉcrire(\"Temps total : \", heures, \" h \", minutes, \" min\")",
   "explain": "Temps = distance / vitesse pour chaque étape : 80 min + 60 min + 60 min = 200 min. On convertit ensuite : la partie entière de 200 / 60 donne 3 h, et il reste 200 − 180 = 20 min."
  }
 },
 "algorithmique-1:logique": {
  "5": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nSi n > 0 Alors\n   Écrire(\"Nombre positif\")\nFinSi",
   "explain": "Un Si sans Sinon : si la condition est fausse, rien n’est affiché."
  },
  "7": {
   "lang": "algo",
   "code": "Écrire(\"Mot de passe :\")\nLire(mdp)\nSi mdp = \"1234\" Alors\n   Écrire(\"Accès autorisé\")\nFinSi",
   "explain": "Le mot de passe est comparé comme une chaîne de caractères, d’où les guillemets autour de 1234."
  },
  "8": {
   "lang": "algo",
   "code": "Écrire(\"Votre âge :\")\nLire(age)\nSi age >= 18 Alors\n   Écrire(\"Vous êtes majeur\")\nSinon\n   Écrire(\"Vous êtes mineur\")\nFinSi",
   "explain": "Avec Sinon, un des deux messages est toujours affiché. « Supérieur ou égal » s’écrit >= : à 18 ans pile, on est majeur."
  },
  "9": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nSi n > 0 Alors\n   Écrire(\"Positif\")\nSinon\n   Écrire(\"Négatif ou nul\")\nFinSi",
   "explain": "Le Sinon couvre tous les autres cas, y compris 0, d’où le message « Négatif ou nul »."
  },
  "10": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nSi n MOD 2 = 0 Alors\n   Écrire(\"Pair\")\nSinon\n   Écrire(\"Impair\")\nFinSi",
   "explain": "n MOD 2 est le reste de la division par 2 : 0 pour un nombre pair, 1 pour un nombre impair."
  },
  "12": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nSi n > 0 Alors\n   Écrire(\"Positif\")\nSinonSi n < 0 Alors\n   Écrire(\"Négatif\")\nSinon\n   Écrire(\"Nul\")\nFinSi",
   "explain": "Trois cas qui s’excluent : SinonSi évite de tester les cas suivants quand un cas est déjà vrai. Le dernier Sinon ne peut correspondre qu’à n = 0."
  },
  "14": {
   "lang": "algo",
   "code": "Écrire(\"Numéro du jour (1 à 7) :\")\nLire(n)\nSelon n Faire\n   1 : Écrire(\"Lundi\")\n   2 : Écrire(\"Mardi\")\n   3 : Écrire(\"Mercredi\")\n   4 : Écrire(\"Jeudi\")\n   5 : Écrire(\"Vendredi\")\n   6 : Écrire(\"Samedi\")\n   7 : Écrire(\"Dimanche\")\n   Sinon : Écrire(\"Numéro invalide\")\nFinSelon",
   "explain": "Selon … Faire remplace une longue suite de SinonSi quand on compare une même variable à des valeurs précises. Le Sinon traite les numéros hors de 1 à 7."
  },
  "15": {
   "lang": "algo",
   "code": "Écrire(\"Premier nombre :\")\nLire(a)\nÉcrire(\"Opérateur (+, -, *, /) :\")\nLire(op)\nÉcrire(\"Deuxième nombre :\")\nLire(b)\nSelon op Faire\n   \"+\" : Écrire(\"Résultat : \", a + b)\n   \"-\" : Écrire(\"Résultat : \", a - b)\n   \"*\" : Écrire(\"Résultat : \", a * b)\n   \"/\" : Si b = 0 Alors\n            Écrire(\"Erreur : division par zéro\")\n         Sinon\n            Écrire(\"Résultat : \", a / b)\n         FinSi\n   Sinon : Écrire(\"Opérateur inconnu\")\nFinSelon",
   "explain": "L’opérateur est lu comme un caractère et comparé à \"+\", \"-\"… Pour la division, on vérifie b avant de diviser : diviser par zéro est impossible."
  },
  "17": {
   "lang": "algo",
   "code": "Écrire(\"Jour, mois, année :\")\nLire(j, m, a)\nbissextile ← (a MOD 4 = 0 ET a MOD 100 <> 0) OU a MOD 400 = 0\nSi m = 2 Alors\n   Si bissextile Alors\n      maxJours ← 29\n   Sinon\n      maxJours ← 28\n   FinSi\nSinonSi m = 4 OU m = 6 OU m = 9 OU m = 11 Alors\n   maxJours ← 30\nSinon\n   maxJours ← 31\nFinSi\nSi m >= 1 ET m <= 12 ET j >= 1 ET j <= maxJours Alors\n   Écrire(\"Date valide\")\nSinon\n   Écrire(\"Date invalide\")\nFinSi",
   "explain": "Une année est bissextile si elle est divisible par 4 mais pas par 100, ou si elle est divisible par 400 (2024 et 2000 le sont, 1900 non). On cherche le nombre de jours du mois, puis on vérifie le mois et le jour."
  },
  "18": {
   "lang": "algo",
   "code": "Écrire(\"Montant de l'achat :\")\nLire(montant)\nÉcrire(\"Membre du programme fidélité ? (O/N)\")\nLire(rep)\nmembre ← rep = \"O\"\nSi montant > 200 ET membre Alors\n   taux ← 20\nSinonSi montant > 200 OU membre Alors\n   taux ← 10\nSinonSi montant > 100 Alors\n   taux ← 5\nSinon\n   taux ← 0\nFinSi\nremise ← montant * taux / 100\nÉcrire(\"Remise : \", taux, \" %, soit \", remise, \" €\")\nÉcrire(\"À payer : \", montant - remise, \" €\")",
   "explain": "L’ordre des tests est essentiel : on teste d’abord le cas le plus avantageux (ET), car un client qui le remplit remplit aussi la condition OU. Avec SinonSi, dès qu’une règle s’applique, les suivantes sont ignorées."
  },
  "19": {
   "lang": "algo",
   "code": "Écrire(\"Longueurs des trois côtés :\")\nLire(a, b, c)\nSi a + b > c ET a + c > b ET b + c > a Alors\n   Si a = b ET b = c Alors\n      Écrire(\"Triangle équilatéral\")\n   SinonSi a = b OU b = c OU a = c Alors\n      Écrire(\"Triangle isocèle\")\n   Sinon\n      Écrire(\"Triangle scalène\")\n   FinSi\n   Si a * a + b * b = c * c OU a * a + c * c = b * b OU b * b + c * c = a * a Alors\n      Écrire(\"C'est aussi un triangle rectangle\")\n   FinSi\nSinon\n   Écrire(\"Ces longueurs ne forment pas un triangle\")\nFinSi",
   "explain": "On vérifie d’abord les trois inégalités : si une seule échoue, il n’y a pas de triangle. On teste équilatéral avant isocèle (un triangle équilatéral a aussi deux côtés égaux). Pour Pythagore, on ne sait pas quel côté est l’hypoténuse, donc on teste les trois possibilités."
  }
 },
 "python-1:bases": {
  "0": {
   "lang": "python",
   "code": "print(\"Bonjour, monde !\")",
   "explain": "print() affiche le texte placé entre guillemets."
  },
  "4": {
   "lang": "python",
   "code": "print(15 + 27)  # 42",
   "explain": "Sans guillemets, Python calcule l’expression avant de l’afficher."
  },
  "5": {
   "lang": "python",
   "code": "print(\"Le résultat est :\", 8 * 9)  # Le résultat est : 72",
   "explain": "On sépare le texte et le calcul par une virgule ; print() ajoute un espace entre les deux."
  },
  "6": {
   "lang": "python",
   "code": "print(\"un\", \"deux\", \"trois\", sep=\"-\")  # un-deux-trois",
   "explain": "Le paramètre sep remplace l’espace qui sépare normalement les valeurs."
  },
  "7": {
   "lang": "python",
   "code": "for i in range(1, 6):\n    print(\"*\" * i)",
   "explain": "\"*\" * i répète l’astérisque i fois : 1, 2, 3, 4 puis 5 étoiles."
  },
  "10": {
   "lang": "python",
   "code": "nom = input(\"Quel est votre nom ? \")\nprint(f\"Bonjour, {nom} !\")",
   "explain": "input() renvoie toujours du texte. Une f-string (f\"…\") insère la variable entre accolades."
  },
  "11": {
   "lang": "python",
   "code": "from datetime import date\n\nannee_naissance = int(input(\"Année de naissance : \"))\nannee_actuelle = date.today().year\nage = annee_actuelle - annee_naissance\nprint(\"Vous avez\", age, \"ans (ou\", age - 1, \"si votre anniversaire n'est pas encore passé)\")",
   "explain": "int() convertit le texte saisi en nombre pour pouvoir calculer. date.today().year donne l’année en cours, ce qui évite d’écrire l’année en dur. Sans le jour et le mois de naissance, l’âge peut avoir un an d’écart."
  },
  "12": {
   "lang": "python",
   "code": "a = float(input(\"Premier nombre : \"))\nb = float(input(\"Deuxième nombre : \"))\nprint(\"Somme :\", a + b)",
   "explain": "Sans float() (ou int()), « + » collerait les deux textes : \"2\" + \"3\" donne \"23\"."
  },
  "14": {
   "lang": "python",
   "code": "c = float(input(\"Température en °C : \"))\nf = c * 9 / 5 + 32\nprint(c, \"°C =\", f, \"°F\")",
   "explain": "On applique la formule telle quelle ; float() permet de saisir des valeurs décimales. 100 °C = 212 °F."
  },
  "15": {
   "lang": "python",
   "code": "n = float(input(\"Entrez un nombre : \"))\nif n > 0:\n    print(\"Positif\")\nelif n < 0:\n    print(\"Négatif\")\nelse:\n    print(\"Nul\")",
   "explain": "elif permet un troisième cas : 0 n’est ni positif ni négatif."
  },
  "16": {
   "lang": "python",
   "code": "n = int(input(\"Entrez un nombre : \"))\nif n % 2 == 0:\n    print(\"Pair\")\nelse:\n    print(\"Impair\")",
   "explain": "% donne le reste de la division : 0 pour un nombre pair."
  },
  "17": {
   "lang": "python",
   "code": "age = int(input(\"Votre âge : \"))\nif age >= 18:\n    print(\"Majeur\")\nelse:\n    print(\"Mineur\")",
   "explain": ">= inclut 18 : à 18 ans, on est majeur."
  },
  "18": {
   "lang": "python",
   "code": "lettre = input(\"Une lettre : \").lower()\nif len(lettre) != 1 or not lettre.isalpha():\n    print(\"Ce n'est pas une lettre\")\nelif lettre in \"aeiouy\":\n    print(\"Voyelle\")\nelse:\n    print(\"Consonne\")",
   "explain": "lower() met la lettre en minuscule pour accepter aussi « A ». in vérifie si la lettre fait partie de la chaîne des voyelles. isalpha() écarte les chiffres et les symboles."
  },
  "19": {
   "lang": "python",
   "code": "a = float(input(\"Premier nombre : \"))\nb = float(input(\"Deuxième nombre : \"))\nif a > b:\n    print(\"Le plus grand est\", a)\nelif b > a:\n    print(\"Le plus grand est\", b)\nelse:\n    print(\"Les deux nombres sont égaux\")",
   "explain": "On prévoit aussi le cas d’égalité, sinon le programme désignerait b à tort comme « le plus grand »."
  },
  "20": {
   "lang": "python",
   "code": "jours = [\"Lundi\", \"Mardi\", \"Mercredi\", \"Jeudi\", \"Vendredi\", \"Samedi\", \"Dimanche\"]\nn = int(input(\"Numéro du jour (1 à 7) : \"))\nif 1 <= n <= 7:\n    print(jours[n - 1])\nelse:\n    print(\"Numéro invalide\")",
   "explain": "Une liste évite sept if/elif : le jour n est à l’indice n − 1, car les indices commencent à 0. On vérifie d’abord que n est entre 1 et 7."
  },
  "21": {
   "lang": "python",
   "code": "note = float(input(\"Note sur 20 : \"))\nif note < 0 or note > 20:\n    print(\"Note invalide\")\nelif note < 10:\n    print(\"Insuffisant\")\nelif note < 13:\n    print(\"Passable\")\nelif note < 16:\n    print(\"Bien\")\nelse:\n    print(\"Très bien\")",
   "explain": "Les seuils (10, 13, 16) sont un exemple à adapter à votre énoncé. Comme les elif sont testés dans l’ordre, il suffit de vérifier la borne supérieure à chaque fois."
  },
  "22": {
   "lang": "python",
   "code": "UTILISATEUR = \"admin\"\nMOT_DE_PASSE = \"1234\"\n\nnom = input(\"Nom d'utilisateur : \")\nmdp = input(\"Mot de passe : \")\nif nom == UTILISATEUR and mdp == MOT_DE_PASSE:\n    print(\"Connexion réussie\")\nelse:\n    print(\"Identifiants incorrects\")",
   "explain": "Les deux conditions doivent être vraies en même temps, d’où and. Le message d’erreur ne précise pas lequel des deux est faux, comme sur un vrai site."
  },
  "23": {
   "lang": "python",
   "code": "n = int(input(\"Entrez un nombre : \"))\nif n % 3 == 0 and n % 5 == 0:\n    print(n, \"est divisible par 3 et par 5\")\nelse:\n    print(n, \"n'est pas divisible par 3 et par 5\")",
   "explain": "Divisible par 3 et par 5 revient à divisible par 15 : on peut aussi écrire n % 15 == 0."
  },
  "24": {
   "lang": "python",
   "code": "couleur = input(\"Couleur du feu : \").lower()\nif couleur == \"rouge\":\n    print(\"Arrêtez-vous\")\nelif couleur == \"orange\":\n    print(\"Ralentissez\")\nelif couleur == \"vert\":\n    print(\"Passez\")\nelse:\n    print(\"Couleur inconnue\")",
   "explain": "lower() accepte « Rouge » comme « rouge ». Le else traite les saisies inattendues."
  },
  "25": {
   "lang": "python",
   "code": "age = int(input(\"Âge : \"))\n\nif age >= 18:\n    print(\"Peut voter\")\nelse:\n    print(\"Ne peut pas voter\")\n\nif age >= 18:\n    print(\"Peut passer le permis de conduire\")\nelse:\n    print(\"Ne peut pas encore conduire\")",
   "explain": "Deux questions indépendantes, donc deux if séparés (et non un elif). Ici les deux âges valent 18 ans ; si votre énoncé donne un autre âge pour conduire, il suffit de changer le second test."
  },
  "26": {
   "lang": "python",
   "code": "a = float(input(\"Côté a : \"))\nb = float(input(\"Côté b : \"))\nc = float(input(\"Côté c : \"))\nif a + b > c and a + c > b and b + c > a:\n    print(\"Ces longueurs forment un triangle\")\nelse:\n    print(\"Impossible de former un triangle\")",
   "explain": "Chaque côté doit être plus petit que la somme des deux autres : il faut vérifier les trois inégalités."
  },
  "27": {
   "lang": "python",
   "code": "annee = int(input(\"Année : \"))\nif (annee % 4 == 0 and annee % 100 != 0) or annee % 400 == 0:\n    print(annee, \"est bissextile\")\nelse:\n    print(annee, \"n'est pas bissextile\")",
   "explain": "Divisible par 4 mais pas par 100, ou divisible par 400. 2024 et 2000 sont bissextiles, 1900 et 2026 ne le sont pas."
  },
  "28": {
   "lang": "python",
   "code": "poids = float(input(\"Poids (kg) : \"))\ntaille = float(input(\"Taille (m) : \"))\nimc = poids / taille ** 2\nprint(\"IMC :\", round(imc, 1))\nif imc < 18.5:\n    print(\"Insuffisance pondérale\")\nelif imc < 25:\n    print(\"Poids normal\")\nelif imc < 30:\n    print(\"Surpoids\")\nelse:\n    print(\"Obésité\")",
   "explain": "** 2 met la taille au carré. Les catégories sont celles de l’OMS : moins de 18,5, de 18,5 à 25, de 25 à 30, et 30 ou plus."
  },
  "29": {
   "lang": "python",
   "code": "score = int(input(\"Score sur 100 : \"))\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelif score >= 60:\n    grade = \"D\"\nelse:\n    grade = \"F\"\nprint(\"Grade :\", grade)",
   "explain": "On teste du plus haut seuil au plus bas : un score de 85 n’atteint pas 90 mais atteint 80, donc B. Les seuils sont ceux du barème américain classique."
  },
  "30": {
   "lang": "python",
   "code": "for i in range(1, 11):\n    print(i)",
   "explain": "range(1, 11) va de 1 à 10 : la borne de fin est exclue."
  },
  "31": {
   "lang": "python",
   "code": "for i in range(1, 11):\n    print(2 * i)",
   "explain": "Les 10 premiers nombres pairs (en commençant à 2) sont 2 × 1, 2 × 2, …, 2 × 10. Autre écriture : range(2, 21, 2)."
  },
  "32": {
   "lang": "python",
   "code": "somme = 0\nfor i in range(1, 101):\n    somme += i\nprint(\"Somme :\", somme)  # 5050",
   "explain": "Un accumulateur qui commence à 0 ; range(1, 101) inclut bien 100."
  },
  "33": {
   "lang": "python",
   "code": "n = int(input(\"Entrez un nombre : \"))\nfor i in range(1, 11):\n    print(f\"{n} x {i} = {n * i}\")",
   "explain": "Une ligne par multiplicateur de 1 à 10."
  },
  "34": {
   "lang": "python",
   "code": "fruits = [\"pomme\", \"banane\", \"orange\", \"fraise\"]\nfor fruit in fruits:\n    print(fruit)",
   "explain": "for … in donne directement chaque élément de la liste, sans indice."
  },
  "35": {
   "lang": "python",
   "code": "mot = input(\"Entrez un mot : \").lower()\nnb = 0\nfor lettre in mot:\n    if lettre in \"aeiouy\":\n        nb += 1\nprint(\"Nombre de voyelles :\", nb)",
   "explain": "On parcourt le mot lettre par lettre ; chaque voyelle augmente le compteur. lower() compte aussi les majuscules."
  },
  "36": {
   "lang": "python",
   "code": "import random\n\nsecret = random.randint(1, 20)\nessai = int(input(\"Devinez le nombre (1 à 20) : \"))\nwhile essai != secret:\n    if essai < secret:\n        print(\"Trop petit\")\n    else:\n        print(\"Trop grand\")\n    essai = int(input(\"Nouvel essai : \"))\nprint(\"Bravo, vous avez trouvé !\")",
   "explain": "while répète tant que la réponse est fausse ; on redemande un nombre à la fin de chaque tour. randint(1, 20) inclut les deux bornes."
  },
  "37": {
   "lang": "python",
   "code": "for i in range(10, 0, -1):\n    print(i)",
   "explain": "Un pas de -1 fait descendre la boucle ; la borne 0 est exclue, donc on s’arrête à 1."
  },
  "38": {
   "lang": "python",
   "code": "for code in range(ord(\"a\"), ord(\"a\") + 5):\n    print(chr(code))",
   "explain": "ord() donne le code d’un caractère et chr() fait l’inverse : on parcourt les codes de « a » à « e ». Plus simple : for lettre in \"abcde\": print(lettre)."
  },
  "39": {
   "lang": "python",
   "code": "n = int(input(\"Entrez un nombre : \"))\nif n < 0:\n    print(\"La factorielle n'existe pas pour un nombre négatif\")\nelse:\n    fact = 1\n    for i in range(2, n + 1):\n        fact *= i\n    print(f\"{n}! = {fact}\")",
   "explain": "L’accumulateur commence à 1 (élément neutre de la multiplication). Pour 0 et 1, la boucle ne tourne pas : 0! = 1! = 1."
  }
 },
 "algorithmique-2:imbrique": {
  "1": {
   "lang": "algo",
   "code": "Lire(age)\nLire(accompagne)\nLire(film)\nSi film = \"Pour tous\" Alors\n   Écrire(\"Accès autorisé\")\nSinonSi film = \"-12\" Alors\n   Si age >= 12 OU accompagne = \"oui\" Alors\n      Écrire(\"Accès autorisé\")\n   Sinon\n      Écrire(\"Accès refusé\")\n   FinSi\nSinon\n   Si age >= 16 Alors\n      Écrire(\"Accès autorisé\")\n   Sinon\n      Écrire(\"Accès refusé\")\n   FinSi\nFinSi",
   "explain": "On regarde d’abord la catégorie du film, puis seulement l’âge et l’accompagnement. Pour « -16 », la présence d’un adulte ne compte pas : on ne teste que l’âge."
  },
  "2": {
   "lang": "algo",
   "code": "Lire(destination)\nLire(poids)\nSi destination = \"nationale\" Alors\n   Si poids < 2 Alors\n      frais ← 5\n   Sinon\n      frais ← 10\n   FinSi\nSinon\n   Si poids < 2 Alors\n      frais ← 15\n   Sinon\n      frais ← 25\n   FinSi\nFinSi\nÉcrire(\"Frais = \", frais, \" €\")",
   "explain": "Le premier Si choisit la grille de tarifs (nationale ou internationale), le Si intérieur choisit le tarif selon le poids."
  },
  "4": {
   "lang": "algo",
   "code": "Lire(role)\nLire(statut)\nSi role = \"admin\" Alors\n   Écrire(\"Accès total\")\nSinonSi role = \"éditeur\" Alors\n   Si statut <> \"verrouillé\" Alors\n      Écrire(\"Accès total\")\n   Sinon\n      Écrire(\"Accès en lecture seule\")\n   FinSi\nSinonSi role = \"lecteur\" Alors\n   Si statut <> \"privé\" Alors\n      Écrire(\"Accès en lecture seule\")\n   Sinon\n      Écrire(\"Accès refusé\")\n   FinSi\nSinon\n   Écrire(\"Accès refusé\")\nFinSi",
   "explain": "Le rôle décide des règles, puis le statut du fichier précise l’accès. Le dernier Sinon traite les rôles inconnus : « dans tous les autres cas, l’accès est refusé »."
  },
  "5": {
   "lang": "algo",
   "code": "Lire(utilisateur)\nLire(mdp)\nSi utilisateur = \"admin\" Alors\n   Si mdp = \"admin123\" Alors\n      Écrire(\"Connexion réussie\")\n   Sinon\n      Écrire(\"Mot de passe incorrect\")\n   FinSi\nSinon\n   Écrire(\"Nom d'utilisateur inconnu\")\nFinSi",
   "explain": "Le mot de passe n’est vérifié que si le nom d’utilisateur existe."
  },
  "6": {
   "lang": "algo",
   "code": "Lire(cuisine)\nLire(budget)\nSi cuisine = \"italienne\" Alors\n   Si budget = \"élevé\" Alors\n      Écrire(\"Restaurant gastronomique\")\n   Sinon\n      Écrire(\"Pizzeria\")\n   FinSi\nSinonSi cuisine = \"rapide\" Alors\n   Écrire(\"Fast-food\")\nSinon\n   Écrire(\"Aucune recommandation\")\nFinSi",
   "explain": "Pour la cuisine rapide, le budget n’est pas consulté : pas besoin de Si intérieur dans cette branche."
  },
  "8": {
   "lang": "algo",
   "code": "Lire(temperature)\nLire(vent)\nSi temperature < 0 Alors\n   Écrire(\"Alerte Grand froid\")\n   Si vent > 50 Alors\n      Écrire(\"Alerte Blizzard\")\n   FinSi\nSinonSi temperature > 35 Alors\n   Écrire(\"Alerte Canicule\")\nSinon\n   Écrire(\"Aucune alerte\")\nFinSi",
   "explain": "« En plus » signifie que la deuxième alerte s’ajoute à la première : on affiche « Grand froid » puis, dans le même bloc, on teste le vent."
  },
  "9": {
   "lang": "algo",
   "code": "Lire(poids)\nLire(couleur)\nSi poids >= 9.8 ET poids <= 10.2 Alors\n   Si couleur = \"conforme\" Alors\n      Écrire(\"Accepté\")\n   Sinon\n      Écrire(\"Rejeté pour couleur non conforme\")\n   FinSi\nSinon\n   Écrire(\"Rejeté pour poids non conforme\")\nFinSi",
   "explain": "« Entre 9.8 et 10.2 » demande deux comparaisons reliées par ET. La couleur n’est contrôlée que si le poids est bon."
  },
  "10": {
   "lang": "algo",
   "code": "Lire(commandes)\nLire(total)\npanierMoyen ← total / commandes\nSi commandes > 10 Alors\n   Si total > 1000 Alors\n      Écrire(\"Client Premium\")\n   Sinon\n      Écrire(\"Client Fidèle\")\n   FinSi\nSinonSi panierMoyen > 150 Alors\n   Écrire(\"Client à fort potentiel\")\nSinon\n   Écrire(\"Client standard\")\nFinSi",
   "explain": "Le panier moyen se calcule à partir du total : total / nombre de commandes. Un client Premium est d’abord fidèle, c’est pourquoi le test du total est à l’intérieur de la branche « plus de 10 commandes »."
  },
  "11": {
   "lang": "algo",
   "code": "Lire(temperature)\nLire(toux)\nLire(mauxDeTete)\nSi temperature > 38 Alors\n   Si toux = \"oui\" Alors\n      Écrire(\"Rhume probable\")\n   Sinon\n      Écrire(\"Infection possible\")\n   FinSi\nSinonSi mauxDeTete = \"oui\" Alors\n   Écrire(\"Migraine possible\")\nSinon\n   Écrire(\"Aucun diagnostic\")\nFinSi",
   "explain": "La fièvre est la première condition ; la toux n’est examinée qu’en cas de fièvre, les maux de tête seulement sans fièvre."
  },
  "12": {
   "lang": "algo",
   "code": "Lire(boursier)\nLire(distance)\nSi boursier = \"oui\" Alors\n   Si distance > 250 Alors\n      Écrire(\"Chambre garantie\")\n   Sinon\n      Écrire(\"Liste d'attente prioritaire\")\n   FinSi\nSinon\n   Écrire(\"Liste d'attente générale\")\nFinSi",
   "explain": "Pour un non-boursier, la distance ne change rien : elle n’est testée que dans la branche boursier."
  },
  "13": {
   "lang": "algo",
   "code": "Lire(distance)\nLire(trafic)\nSi distance < 5 Alors\n   Écrire(\"Itinéraire à pied\")\n   Si trafic = \"fluide\" Alors\n      Écrire(\"Temps estimé : moins de 30 minutes\")\n   FinSi\nSinon\n   Écrire(\"Itinéraire en voiture\")\n   Si trafic = \"dense\" Alors\n      Écrire(\"Suggestion : transports en commun\")\n   FinSi\nFinSi",
   "explain": "Dans chaque branche, on affiche d’abord le mode de déplacement, puis un Si sans Sinon ajoute éventuellement un message."
  },
  "14": {
   "lang": "algo",
   "code": "Lire(stock)\nLire(seuil)\nLire(fournisseur)\nLire(promotion)\nSi stock < seuil Alors\n   Si fournisseur = \"local\" Alors\n      Écrire(\"Commande urgente passée\")\n   Sinon\n      Écrire(\"Commande standard passée\")\n   FinSi\nSinonSi promotion = \"oui\" Alors\n   Écrire(\"Vérifier les ventes\")\nSinon\n   Écrire(\"Stock suffisant\")\nFinSi",
   "explain": "Le type de fournisseur n’a de sens que si une commande est passée ; la promotion n’est examinée que lorsque le stock est suffisant."
  },
  "15": {
   "lang": "algo",
   "code": "Lire(connu)\nLire(objet)\nLire(pieceJointe)\nSi connu = \"oui\" Alors\n   Écrire(\"Boîte principale\")\n   Si objet = \"urgent\" Alors\n      Écrire(\"Marqué prioritaire\")\n   FinSi\nSinon\n   Si pieceJointe = \"non\" Alors\n      Écrire(\"Spam potentiel\")\n   Sinon\n      Écrire(\"Quarantaine\")\n   FinSi\nFinSi",
   "explain": "Pour un expéditeur connu, on range le message puis on teste l’objet. En algorithme simple, on compare l’objet au mot « urgent » ; en Python, on vérifierait s’il le contient avec \"urgent\" in objet.lower()."
  },
  "16": {
   "lang": "algo",
   "code": "Lire(revenu)\nLire(marie)\nLire(enfants)\nSi revenu > 50000 Alors\n   Si marie = \"oui\" Alors\n      taux ← 25\n   Sinon\n      taux ← 30\n   FinSi\nSinonSi revenu >= 20000 Alors\n   Si enfants > 2 Alors\n      taux ← 10\n   Sinon\n      taux ← 15\n   FinSi\nSinon\n   taux ← 0\nFinSi\nÉcrire(\"Taux : \", taux, \" %\")",
   "explain": "L’énoncé ne donne pas de taux sous 20 000 € : on a choisi 0 %. La situation familiale ne compte que dans la tranche où elle est mentionnée (mariage au-dessus de 50 000 €, enfants entre 20 000 et 50 000 €)."
  },
  "17": {
   "lang": "algo",
   "code": "Lire(experience)\nLire(diplome)\nLire(anglais)\nSi experience > 5 Alors\n   Si diplome = \"Master\" Alors\n      Écrire(\"Convoqué pour un entretien\")\n   Sinon\n      Écrire(\"CV mis en attente\")\n   FinSi\nSinonSi anglais = \"oui\" Alors\n   Écrire(\"Profil à revoir par un manager\")\nSinon\n   Écrire(\"Candidature refusée\")\nFinSi",
   "explain": "Le diplôme n’est examiné que pour les candidats expérimentés ; l’anglais seulement pour les autres."
  },
  "18": {
   "lang": "algo",
   "code": "Lire(solde)\nLire(age)\nLire(decouvert)\nSi solde > 10000 Alors\n   Si age < 30 Alors\n      Écrire(\"Placement financier et offre jeune dynamique\")\n   Sinon\n      Écrire(\"Placement financier\")\n   FinSi\nSinonSi solde < 1000 ET decouvert = \"oui\" Alors\n   Écrire(\"Rendez-vous avec un conseiller\")\nSinon\n   Écrire(\"Aucune offre particulière\")\nFinSi",
   "explain": "Le deuxième cas combine deux conditions avec ET : un solde faible sans découvert ne déclenche pas de rendez-vous."
  },
  "19": {
   "lang": "algo",
   "code": "Lire(humidite)\nLire(pluie)\nLire(temperature)\nSi humidite < 30 Alors\n   Si pluie = \"oui\" Alors\n      Écrire(\"Arrosage modéré\")\n   Sinon\n      Écrire(\"Arrosage intensif\")\n   FinSi\nSinonSi temperature > 30 Alors\n   Écrire(\"Surveiller l'évaporation\")\nSinon\n   Écrire(\"Pas d'arrosage\")\nFinSi",
   "explain": "L’arrosage ne s’active que si le sol est sec ; la prévision de pluie décide alors de son intensité."
  },
  "20": {
   "lang": "algo",
   "code": "Lire(profil)\nLire(appareil)\nLire(modeSombre)\nSi profil = \"débutant\" Alors\n   Écrire(\"Interface simplifiée\")\n   Si appareil = \"mobile\" Alors\n      Écrire(\"Boutons agrandis\")\n   FinSi\nSinonSi profil = \"expert\" Alors\n   Écrire(\"Interface complète\")\n   Si modeSombre = \"oui\" Alors\n      Écrire(\"Thème sombre\")\n   FinSi\nFinSi",
   "explain": "Chaque profil a sa propre option : l’appareil n’est testé que pour un débutant, le mode sombre que pour un expert."
  },
  "21": {
   "lang": "algo",
   "code": "Lire(delai)\nLire(emballe)\nLire(typeClient)\nSi delai <= 30 Alors\n   Si emballe = \"oui\" Alors\n      Écrire(\"Remboursement total\")\n   Sinon\n      Écrire(\"Remboursement partiel\")\n   FinSi\nSinonSi typeClient = \"Premium\" Alors\n   Écrire(\"Avoir proposé\")\nSinon\n   Écrire(\"Retour refusé\")\nFinSi",
   "explain": "« Dans les 30 jours » inclut le 30e jour, d’où <= 30. Après ce délai, seul le client Premium obtient quelque chose."
  },
  "22": {
   "lang": "algo",
   "code": "Lire(montant)\nLire(jour)\npoints ← montant\nSi montant > 100 Alors\n   points ← points * 2\n   Si jour = \"mardi\" Alors\n      points ← points + 50\n   FinSi\nFinSi\nÉcrire(points, \" points\")",
   "explain": "On part de 1 point par euro, puis on modifie ce total : d’abord le doublement, ensuite le bonus du mardi, qui n’existe que pour les achats de plus de 100 €. 120 € un mardi → 120 × 2 + 50 = 290 points."
  },
  "23": {
   "lang": "algo",
   "code": "Lire(billet)\nLire(invitation)\nLire(surListe)\nSi billet = \"VIP\" Alors\n   Si invitation = \"oui\" Alors\n      Écrire(\"Zone VIP et coulisses\")\n   Sinon\n      Écrire(\"Zone VIP\")\n   FinSi\nSinonSi billet = \"Standard\" Alors\n   Écrire(\"Zone générale\")\nSinonSi surListe = \"oui\" Alors\n   Écrire(\"Zone générale\")\nSinon\n   Écrire(\"Accès refusé\")\nFinSi",
   "explain": "Une personne sans billet mais invitée reçoit un billet Standard : elle obtient donc le même accès (zone générale)."
  },
  "24": {
   "lang": "algo",
   "code": "Lire(typeSport)\nLire(meteo)\nLire(matinal)\nSi typeSport = \"équipe\" Alors\n   Si meteo = \"bonne\" Alors\n      Écrire(\"Football en extérieur\")\n   Sinon\n      Écrire(\"Basket en salle\")\n   FinSi\nSinonSi matinal = \"oui\" Alors\n   Écrire(\"Jogging\")\nSinon\n   Écrire(\"Pas de suggestion\")\nFinSi",
   "explain": "La météo ne compte que pour les sports d’équipe ; pour un sport individuel, on regarde si l’utilisateur est matinal."
  },
  "25": {
   "lang": "algo",
   "code": "Lire(temperature)\nLire(presence)\nLire(saison)\nSi temperature < 19 Alors\n   Si presence = \"non\" Alors\n      Écrire(\"Chauffage en mode éco (17 °C)\")\n   Sinon\n      Écrire(\"Chauffage à 20 °C\")\n   FinSi\nSinonSi temperature > 22 Alors\n   Si saison = \"été\" Alors\n      Écrire(\"Climatisation activée\")\n   FinSi\nFinSi",
   "explain": "Entre 19 et 22 °C, rien ne se passe. Au-dessus de 22 °C, la climatisation dépend de la saison : un Si sans Sinon suffit."
  },
  "26": {
   "lang": "algo",
   "code": "Lire(typeContenu)\nLire(age)\nLire(classement)\nSi typeContenu = \"éducatif\" Alors\n   Écrire(\"Contenu autorisé\")\nSinonSi typeContenu = \"divertissement\" Alors\n   Si age < 10 Alors\n      Si classement = \"pour tous\" Alors\n         Écrire(\"Contenu autorisé\")\n      Sinon\n         Écrire(\"Contenu bloqué\")\n      FinSi\n   Sinon\n      Si classement = \"pour tous\" OU classement = \"-12 ans\" Alors\n         Écrire(\"Contenu autorisé\")\n      Sinon\n         Écrire(\"Contenu bloqué\")\n      FinSi\n   FinSi\nFinSi",
   "explain": "Trois niveaux d’imbrication : le type de contenu, puis l’âge, puis le classement. À partir de 10 ans, deux classements sont permis, d’où le OU."
  },
  "27": {
   "lang": "algo",
   "code": "Lire(heures)\nLire(erreurs)\nLire(moisDepuisMaintenance)\nSi heures > 1000 Alors\n   Si erreurs = \"oui\" Alors\n      Écrire(\"Maintenance prioritaire\")\n   Sinon\n      Écrire(\"Maintenance préventive\")\n   FinSi\nSinonSi moisDepuisMaintenance > 12 Alors\n   Écrire(\"Inspection de routine\")\nSinon\n   Écrire(\"Aucune intervention\")\nFinSi",
   "explain": "« Plus d’un an » se traduit en mois : plus de 12 mois depuis la dernière maintenance."
  },
  "28": {
   "lang": "algo",
   "code": "Lire(avance)\nLire(membre)\nprix ← 200\nSi avance > 30 Alors\n   prix ← prix * 0.8\n   Si membre = \"oui\" Alors\n      prix ← prix * 0.9\n   FinSi\nSinonSi avance < 3 Alors\n   prix ← prix * 1.5\nFinSi\nÉcrire(\"Prix : \", prix, \" €\")",
   "explain": "Les réductions se cumulent l’une après l’autre : les 10 % s’appliquent au prix déjà réduit, pas au prix de base. 200 × 0,8 = 160, puis 160 × 0,9 = 144 €."
  },
  "29": {
   "lang": "algo",
   "code": "Lire(priorite)\nLire(budget)\nLire(utilisation)\nSi priorite = \"photographie\" Alors\n   Si budget < 800 Alors\n      Écrire(\"Modèle Standard\")\n   Sinon\n      Écrire(\"Modèle Pro\")\n   FinSi\nSinonSi priorite = \"autonomie\" Alors\n   Si utilisation = \"intensive\" Alors\n      Écrire(\"Modèle Max\")\n   Sinon\n      Écrire(\"Modèle Standard\")\n   FinSi\nFinSi",
   "explain": "Le budget n’intervient que pour la photo, l’utilisation que pour l’autonomie. L’énoncé ne précise pas le cas « autonomie, utilisation normale » : on propose le Modèle Standard."
  }
 },
 "algorithmique-6:conditions": {
  "0": {
   "lang": "algo",
   "code": "Écrire(\"Entrez l'âge :\")\nLire(age)\nSi age >= 18 Alors\n   Écrire(\"Majeur\")\nFinSi",
   "explain": "« Supérieur ou égal » s’écrit >=. Le Si n’a pas de Sinon : pour 15, rien ne s’affiche."
  },
  "1": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nSi n > 0 Alors\n   Écrire(\"Positif\")\nFinSi",
   "explain": "« Strictement supérieur » s’écrit > : 0 n’affiche rien."
  },
  "2": {
   "lang": "algo",
   "code": "Écrire(\"Mot de passe :\")\nLire(mdp)\nSi mdp = \"secret\" Alors\n   Écrire(\"Accès autorisé\")\nFinSi",
   "explain": "Le mot de passe est une chaîne de caractères : on le compare à \"secret\" entre guillemets."
  },
  "3": {
   "lang": "algo",
   "code": "Écrire(\"Température en °C :\")\nLire(t)\nSi t > 25 Alors\n   Écrire(\"Il fait chaud\")\nFinSi",
   "explain": "Une seule condition, sans Sinon. 25 tout juste n’est pas « supérieur à 25 »."
  },
  "4": {
   "lang": "algo",
   "code": "Écrire(\"Quantité en stock :\")\nLire(quantite)\nSi quantite > 0 Alors\n   Écrire(\"Produit disponible\")\nFinSi",
   "explain": "Avec une quantité de 0, la condition est fausse et rien n’est affiché."
  },
  "5": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre entier :\")\nLire(n)\nSi n MOD 2 = 0 Alors\n   Écrire(\"Pair\")\nFinSi",
   "explain": "Un nombre est pair si le reste de sa division par 2 (MOD 2) vaut 0."
  },
  "6": {
   "lang": "algo",
   "code": "Écrire(\"Note de l'étudiant :\")\nLire(note)\nSi note >= 10 Alors\n   Écrire(\"Admis\")\nFinSi",
   "explain": "10 est inclus : >= 10."
  },
  "7": {
   "lang": "algo",
   "code": "Écrire(\"Prix de l'article :\")\nLire(prix)\nSi prix > 100 Alors\n   Écrire(\"Vous avez droit à une réduction\")\nFinSi",
   "explain": "« Supérieur à 100 » : un prix de 100 exactement ne donne pas droit à la réduction."
  },
  "8": {
   "lang": "algo",
   "code": "Écrire(\"Êtes-vous abonné (oui/non) ?\")\nLire(reponse)\nSi reponse = \"oui\" Alors\n   Écrire(\"Accès au contenu premium\")\nFinSi",
   "explain": "La réponse est un texte : on la compare à \"oui\"."
  },
  "9": {
   "lang": "algo",
   "code": "Écrire(\"Vitesse (km/h) :\")\nLire(vitesse)\nSi vitesse > 90 Alors\n   Écrire(\"Vitesse excessive\")\nFinSi",
   "explain": "On compare la vitesse à la limite de 90 km/h."
  },
  "10": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre :\")\nLire(n)\nSi n > 0 Alors\n   Écrire(\"Positif\")\nSinonSi n < 0 Alors\n   Écrire(\"Négatif\")\nSinon\n   Écrire(\"Zéro\")\nFinSi",
   "explain": "Trois cas qui s’excluent : on teste > 0, puis < 0 ; le Sinon ne peut plus correspondre qu’à 0."
  },
  "11": {
   "lang": "algo",
   "code": "Écrire(\"Âge :\")\nLire(age)\nSi age <= 12 Alors\n   Écrire(\"Enfant\")\nSinonSi age <= 17 Alors\n   Écrire(\"Adolescent\")\nSinonSi age <= 64 Alors\n   Écrire(\"Adulte\")\nSinon\n   Écrire(\"Senior\")\nFinSi",
   "explain": "Avec SinonSi, chaque test sait que les précédents sont faux : arrivé à age <= 17, on sait déjà que age > 12. Il suffit donc de tester la borne supérieure de chaque tranche."
  },
  "12": {
   "lang": "algo",
   "code": "Écrire(\"Note sur 20 :\")\nLire(note)\nSi note < 10 Alors\n   Écrire(\"Échec\")\nSinonSi note < 13 Alors\n   Écrire(\"Passable\")\nSinonSi note < 15 Alors\n   Écrire(\"Assez Bien\")\nSinonSi note < 17 Alors\n   Écrire(\"Bien\")\nSinon\n   Écrire(\"Très Bien\")\nFinSi",
   "explain": "On utilise des bornes « strictement inférieur » (< 13, < 15…) pour que les notes à virgule comme 12,5 tombent aussi dans une tranche. Avec 10-12, 13-14… une note de 12,5 ne serait dans aucune."
  },
  "14": {
   "lang": "algo",
   "code": "Écrire(\"Nombre entre 1 et 7 :\")\nLire(n)\nSelon n Faire\n   1 : Écrire(\"Lundi\")\n   2 : Écrire(\"Mardi\")\n   3 : Écrire(\"Mercredi\")\n   4 : Écrire(\"Jeudi\")\n   5 : Écrire(\"Vendredi\")\n   6 : Écrire(\"Samedi\")\n   7 : Écrire(\"Dimanche\")\n   Sinon : Écrire(\"Nombre invalide\")\nFinSelon",
   "explain": "Selon compare n à chaque valeur ; le Sinon de Selon attrape tout ce qui n’est pas entre 1 et 7."
  },
  "15": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un caractère :\")\nLire(c)\nSi (c >= \"a\" ET c <= \"z\") OU (c >= \"A\" ET c <= \"Z\") Alors\n   Si c = \"a\" OU c = \"e\" OU c = \"i\" OU c = \"o\" OU c = \"u\" OU c = \"y\" OU c = \"A\" OU c = \"E\" OU c = \"I\" OU c = \"O\" OU c = \"U\" OU c = \"Y\" Alors\n      Écrire(\"Voyelle\")\n   Sinon\n      Écrire(\"Consonne\")\n   FinSi\nSinon\n   Écrire(\"Autre caractère\")\nFinSi",
   "explain": "On vérifie d’abord que c’est une lettre : les lettres se suivent dans l’ordre alphabétique, donc on compare c à \"a\" et \"z\" (et aux majuscules). Ensuite seulement, on distingue voyelle et consonne. En Python : c.lower() in \"aeiouy\"."
  },
  "16": {
   "lang": "algo",
   "code": "Écrire(\"Numéro du mois (1 à 12) :\")\nLire(mois)\nSelon mois Faire\n   12, 1, 2 : Écrire(\"Hiver\")\n   3, 4, 5 : Écrire(\"Printemps\")\n   6, 7, 8 : Écrire(\"Été\")\n   9, 10, 11 : Écrire(\"Automne\")\n   Sinon : Écrire(\"Mois invalide\")\nFinSelon",
   "explain": "Un même cas de Selon peut regrouper plusieurs valeurs séparées par des virgules : c’est plus court qu’un Si avec plusieurs OU."
  },
  "17": {
   "lang": "algo",
   "code": "Écrire(\"Les trois côtés a, b, c :\")\nLire(a, b, c)\nSi a = b ET b = c Alors\n   Écrire(\"Équilatéral\")\nSinonSi a = b OU b = c OU a = c Alors\n   Écrire(\"Isocèle\")\nSinon\n   Écrire(\"Scalène\")\nFinSi",
   "explain": "On teste équilatéral en premier : un triangle équilatéral a aussi deux côtés égaux, il serait sinon classé isocèle. Pour l’isocèle, il faut envisager les trois paires de côtés."
  },
  "18": {
   "lang": "algo",
   "code": "Écrire(\"Deux nombres puis l'opération :\")\nLire(a, b)\nLire(op)\nSi op = \"+\" Alors\n   Écrire(\"Résultat : \", a + b)\nSinonSi op = \"-\" Alors\n   Écrire(\"Résultat : \", a - b)\nSinonSi op = \"*\" Alors\n   Écrire(\"Résultat : \", a * b)\nSinonSi op = \"/\" Alors\n   Si b = 0 Alors\n      Écrire(\"Erreur : Division par zéro impossible\")\n   Sinon\n      Écrire(\"Résultat : \", a / b)\n   FinSi\nSinon\n   Écrire(\"Opération invalide\")\nFinSi",
   "explain": "Le cas de la division contient un Si imbriqué : on vérifie le diviseur avant de diviser."
  },
  "20": {
   "lang": "algo",
   "code": "Écrire(\"Nom d'utilisateur :\")\nLire(nom)\nÉcrire(\"Mot de passe :\")\nLire(mdp)\nSi nom = \"admin\" ET mdp = \"1234\" Alors\n   Écrire(\"Accès administrateur\")\nSinonSi nom = \"user\" ET mdp = \"azerty\" Alors\n   Écrire(\"Accès utilisateur\")\nSinon\n   Écrire(\"Accès refusé\")\nFinSi",
   "explain": "Chaque accès demande deux conditions vraies en même temps (ET). « admin » avec le mot de passe de « user » est donc refusé."
  },
  "21": {
   "lang": "algo",
   "code": "Écrire(\"Jour, mois, année :\")\nLire(j, m, a)\nSi m = 2 Alors\n   maxJours ← 28\nSinonSi m = 4 OU m = 6 OU m = 9 OU m = 11 Alors\n   maxJours ← 30\nSinon\n   maxJours ← 31\nFinSi\nSi m >= 1 ET m <= 12 ET j >= 1 ET j <= maxJours Alors\n   Écrire(\"Date valide\")\nSinon\n   Écrire(\"Date invalide\")\nFinSi",
   "explain": "On cherche d’abord combien de jours a le mois (28, 30 ou 31), puis on vérifie que le mois est entre 1 et 12 et le jour entre 1 et ce maximum. Février a toujours 28 jours ici, puisqu’on ignore les années bissextiles."
  },
  "24": {
   "lang": "algo",
   "code": "Écrire(\"Montant de la commande :\")\nLire(montant)\nÉcrire(\"Client premium (oui/non) ?\")\nLire(premium)\nSi montant > 50 OU premium = \"oui\" Alors\n   Écrire(\"Livraison gratuite\")\nSinon\n   Écrire(\"Livraison payante\")\nFinSi",
   "explain": "Il suffit qu’une des deux conditions soit vraie pour que la livraison soit gratuite : c’est un OU."
  },
  "25": {
   "lang": "algo",
   "code": "Écrire(\"Température :\")\nLire(t)\nSi t < 0 Alors\n   Écrire(\"Très froide\")\nSinonSi t <= 10 Alors\n   Écrire(\"Froide\")\nSinonSi t <= 20 Alors\n   Écrire(\"Tempérée\")\nSinonSi t <= 30 Alors\n   Écrire(\"Chaude\")\nSinon\n   Écrire(\"Très chaude\")\nFinSi",
   "explain": "Les tranches de l’énoncé (0-10, 11-20…) laissent des trous pour les valeurs décimales comme 10,5 °C. Avec <= 10, <= 20, <= 30, toutes les températures sont couvertes."
  },
  "26": {
   "lang": "algo",
   "code": "Écrire(\"Heures et minutes :\")\nLire(h, m)\nSi h >= 0 ET h <= 23 ET m >= 0 ET m <= 59 Alors\n   Si h < 12 Alors\n      Écrire(\"Heure valide, Matin\")\n   SinonSi h < 17 Alors\n      Écrire(\"Heure valide, Après-midi\")\n   Sinon\n      Écrire(\"Heure valide, Soir\")\n   FinSi\nSinon\n   Écrire(\"Heure invalide\")\nFinSi",
   "explain": "On valide d’abord l’heure (quatre conditions reliées par ET), puis, seulement si elle est valide, on cherche le moment de la journée."
  },
  "27": {
   "lang": "algo",
   "code": "Écrire(\"Poids du colis (kg) :\")\nLire(poids)\nÉcrire(\"Destination (A ou B) :\")\nLire(dest)\nSi dest = \"A\" Alors\n   Si poids < 1 Alors\n      frais ← 5\n   SinonSi poids <= 5 Alors\n      frais ← 10\n   Sinon\n      frais ← 15\n   FinSi\nSinon\n   Si poids < 1 Alors\n      frais ← 7\n   SinonSi poids <= 5 Alors\n      frais ← 12\n   Sinon\n      frais ← 20\n   FinSi\nFinSi\nÉcrire(\"Frais de port : \", frais, \"€\")",
   "explain": "La destination choisit la grille de prix, le poids choisit la ligne. « De 1 kg à 5 kg » inclut 5 kg, d’où <= 5."
  },
  "28": {
   "lang": "algo",
   "code": "Écrire(\"Entrez un nombre entier :\")\nLire(n)\nSi n MOD 2 = 0 Alors\n   parite ← \"Pair\"\nSinon\n   parite ← \"Impair\"\nFinSi\nSi n > 0 Alors\n   signe ← \"Positif\"\nSinonSi n < 0 Alors\n   signe ← \"Négatif\"\nSinon\n   signe ← \"Nul\"\nFinSi\nÉcrire(parite, \" et \", signe)",
   "explain": "Deux questions indépendantes, donc deux Si l’un après l’autre (et non imbriqués). On garde chaque réponse dans une variable pour tout afficher sur une seule ligne. -3 MOD 2 donne 1 en Python ; dans certains langages, il donne -1 : le test MOD 2 = 0 reste juste dans tous les cas."
  },
  "29": {
   "lang": "algo",
   "code": "Écrire(\"Note (0-20) et coefficient (1-3) :\")\nLire(note, coef)\nSi note < 0 OU note > 20 Alors\n   Écrire(\"Note invalide\")\nSinonSi coef < 1 OU coef > 3 Alors\n   Écrire(\"Coefficient invalide\")\nSinon\n   ponderee ← note * coef\n   Si note < 10 Alors\n      mention ← \"Échec\"\n   SinonSi note < 13 Alors\n      mention ← \"Passable\"\n   SinonSi note <= 15 Alors\n      mention ← \"Bien\"\n   Sinon\n      mention ← \"Très Bien\"\n   FinSi\n   Écrire(\"Note pondérée : \", ponderee, \", Mention : \", mention)\nFinSi",
   "explain": "On contrôle d’abord les entrées, puis on calcule. La mention dépend de la note sur 20, pas de la note pondérée (sinon 12 × 2 = 24 ne correspondrait à aucune tranche)."
  },
  "30": {
   "lang": "algo",
   "code": "Écrire(\"1: Café\")\nÉcrire(\"2: Thé\")\nÉcrire(\"3: Jus d'orange\")\nÉcrire(\"Votre choix :\")\nLire(choix)\nSelon choix Faire\n   1 : Écrire(\"Vous avez choisi : Café\")\n   2 : Écrire(\"Vous avez choisi : Thé\")\n   3 : Écrire(\"Vous avez choisi : Jus d'orange\")\n   Sinon : Écrire(\"Choix invalide\")\nFinSelon",
   "explain": "On affiche d’abord le menu, puis Selon associe chaque numéro à sa boisson."
  },
  "31": {
   "lang": "algo",
   "code": "Écrire(\"Deux nombres puis l'opération :\")\nLire(a, b)\nLire(op)\nSelon op Faire\n   \"+\" : Écrire(\"Résultat : \", a + b)\n   \"-\" : Écrire(\"Résultat : \", a - b)\n   \"*\" : Écrire(\"Résultat : \", a * b)\n   \"/\" : Si b = 0 Alors\n            Écrire(\"Erreur : Division par zéro impossible\")\n         Sinon\n            Écrire(\"Résultat : \", a / b)\n         FinSi\n   Sinon : Écrire(\"Opération invalide\")\nFinSelon",
   "explain": "Même exercice que la calculatrice, mais avec Selon (structure de choix). Un cas de Selon peut contenir plusieurs instructions, ici un Si pour la division."
  },
  "33": {
   "lang": "algo",
   "code": "Écrire(\"Code produit :\")\nLire(code)\nSelon code Faire\n   101 : Écrire(\"Catégorie : Électronique\")\n   202 : Écrire(\"Catégorie : Vêtements\")\n   303 : Écrire(\"Catégorie : Alimentaire\")\n   404 : Écrire(\"Catégorie : Livres\")\n   Sinon : Écrire(\"Code produit invalide\")\nFinSelon",
   "explain": "Chaque code connu a son cas ; le Sinon gère tous les autres codes."
  },
  "34": {
   "lang": "algo",
   "code": "Écrire(\"Couleur :\")\nLire(couleur)\nSelon couleur Faire\n   \"rouge\", \"vert\", \"bleu\" : Écrire(\"C'est une couleur primaire\")\n   Sinon : Écrire(\"Ce n'est pas une couleur primaire\")\nFinSelon",
   "explain": "Les trois couleurs primaires sont regroupées dans un seul cas. Remarque : ici on suit l’énoncé (couleurs primaires de la lumière : rouge, vert, bleu)."
  },
  "35": {
   "lang": "algo",
   "code": "Écrire(\"État civil (C, M, D, V) :\")\nLire(lettre)\nSelon lettre Faire\n   \"C\" : Écrire(\"Célibataire\")\n   \"M\" : Écrire(\"Marié(e)\")\n   \"D\" : Écrire(\"Divorcé(e)\")\n   \"V\" : Écrire(\"Veuf(ve)\")\n   Sinon : Écrire(\"Entrée invalide\")\nFinSelon",
   "explain": "La lettre est un caractère : chaque cas s’écrit entre guillemets."
  },
  "36": {
   "lang": "algo",
   "code": "Écrire(\"Nombre de roues :\")\nLire(roues)\nSelon roues Faire\n   2 : Écrire(\"Moto\")\n   3 : Écrire(\"Tricycle\")\n   4 : Écrire(\"Voiture\")\n   6 : Écrire(\"Camion\")\n   Sinon : Écrire(\"Type inconnu\")\nFinSelon",
   "explain": "Selon avec un Sinon pour « Autre »."
  },
  "37": {
   "lang": "algo",
   "code": "Écrire(\"Numéro de l'action :\")\nLire(action)\nSelon action Faire\n   1 : points ← 10\n   2 : points ← 20\n   3 : points ← 50\n   Sinon : points ← 0\nFinSelon\nÉcrire(\"Points gagnés : \", points)",
   "explain": "Chaque cas affecte une valeur à points, et l’affichage est fait une seule fois après Selon : moins de répétitions."
  },
  "38": {
   "lang": "algo",
   "code": "Écrire(\"Montant en euros :\")\nLire(montant)\nÉcrire(\"Devise cible (U, L, Y) :\")\nLire(devise)\nSelon devise Faire\n   \"U\" : Écrire(montant * 1.1, \" USD\")\n   \"L\" : Écrire(montant * 0.85, \" GBP\")\n   \"Y\" : Écrire(montant * 130, \" JPY\")\n   Sinon : Écrire(\"Devise cible invalide\")\nFinSelon",
   "explain": "Le montant est multiplié par le taux de la devise choisie. 100 € → 110 USD ; 50 € → 42,5 GBP. (En Python, le résultat s’affiche 110.0 car c’est un nombre réel.)"
  },
  "39": {
   "lang": "algo",
   "code": "Écrire(\"Niveau de priorité (1, 2 ou 3) :\")\nLire(niveau)\nSelon niveau Faire\n   1 : Écrire(\"Action immédiate requise\")\n   2 : Écrire(\"Action à planifier\")\n   3 : Écrire(\"Action facultative\")\n   Sinon : Écrire(\"Niveau de priorité inconnu\")\nFinSelon",
   "explain": "Un cas par niveau, et le Sinon pour les niveaux inconnus."
  }
 }
};
