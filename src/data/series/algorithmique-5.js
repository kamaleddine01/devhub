// Ressources M102 envoyées le 20 décembre 2026 : séries, contrôles et EFM, avec les corrigés DEVHUB.
// Les documents d’origine sont hébergés avec le site, dans /docs/m102/.
export const repetitives1 = {
 "category": "exercices",
 "type": "serie",
 "chapter": "ch4",
 "level": "debutant",
 "minutes": 180,
 "title": "Structures répétitives — 17 exercices en 3 niveaux",
 "description": "Somme, saisie contrôlée, puissance, table de multiplication, factorielle, maximum, nombres premiers, séries mathématiques et PGCD.",
 "note": "Corrections proposées par DEVHUB pour les exercices 2, 3, 9 et 17.",
 "file": {
  "url": "/docs/m102/structures-repetitives-1.pdf",
  "format": "PDF",
  "pages": 3
 },
 "items": [
  {
   "title": "Niveau 1 — Somme des n premiers entiers",
   "text": "Calculez la somme des n premiers entiers, n étant saisi par l’utilisateur."
  },
  {
   "title": "Niveau 1 — Nombre entre 1 et 3",
   "text": "Demandez un nombre compris entre 1 et 3 jusqu’à ce que la réponse convienne.",
   "solution": {
    "lang": "algo",
    "code": "Répéter\n   Écrire(\"Entrez un nombre entre 1 et 3 :\")\n   Lire(n)\nJusqu’à n >= 1 ET n <= 3",
    "explain": "Répéter garantit au moins une saisie, et la condition d’arrêt est exactement « la réponse convient »."
   }
  },
  {
   "title": "Niveau 1 — Puissance xⁿ",
   "text": "Lisez un nombre x puis un entier n, puis calculez et affichez xⁿ en effectuant n multiplications.",
   "solution": {
    "lang": "algo",
    "code": "Lire(x)\nLire(n)\np ← 1\nPour i ← 1 à n Faire\n   p ← p * x\nFinPour\nÉcrire(x, \" puissance \", n, \" = \", p)",
    "explain": "p commence à 1 : ainsi x⁰ vaut bien 1 quand la boucle ne tourne pas."
   }
  },
  {
   "title": "Niveau 1 — Nombre entre 10 et 20",
   "text": "Demandez un nombre entre 10 et 20 jusqu’à ce que la réponse convienne. Affichez « Plus petit ! » si la réponse dépasse 20 et « Plus grand ! » si elle est inférieure à 10."
  },
  {
   "title": "Niveau 1 — Les dix nombres suivants",
   "text": "Demandez un nombre de départ puis affichez les dix nombres suivants. Exemple : pour 17, affichez de 18 à 27."
  },
  {
   "title": "Niveau 1 — Table de multiplication",
   "text": "Demandez un nombre puis affichez sa table de multiplication :\n```text\n7 * 1 = 7\n7 * 2 = 14\n7 * 3 = 21\n...\n```"
  },
  {
   "title": "Niveau 1 — Factorielle",
   "text": "Demandez un nombre et calculez sa factorielle. Rappel : 8! = 1 × 2 × 3 × 4 × 5 × 6 × 7 × 8."
  },
  {
   "title": "Niveau 2 — Le plus grand de 20 nombres",
   "text": "Demandez 20 nombres puis indiquez le plus grand :\n```text\nEntrer le nombre numéro 1 : 12\nEntrer le nombre numéro 2 : 14\n...\n```"
  },
  {
   "title": "Niveau 2 — Le plus grand, saisie terminée par 0",
   "text": "Même exercice, mais on ne sait pas d’avance combien de nombres seront saisis : la saisie s’arrête quand l’utilisateur entre 0.",
   "solution": {
    "lang": "algo",
    "code": "Lire(n)\nmax ← n\nTantQue n <> 0 Faire\n   Si n > max Alors\n      max ← n\n   FinSi\n   Lire(n)\nFinTantQue\nÉcrire(\"Le plus grand est : \", max)",
    "explain": "Le 0 sert seulement à arrêter : on lit la valeur suivante à la fin de chaque tour, pour que le 0 ne soit jamais comparé. (Si l’utilisateur tape 0 tout de suite, il n’y a pas de maximum à afficher.)"
   }
  },
  {
   "title": "Niveau 2 — Nombre premier",
   "text": "Vérifiez si un entier est premier ou non."
  },
  {
   "title": "Niveau 2 — Moyenne jusqu’à un nombre négatif",
   "text": "Calculez la moyenne d’une série d’entiers positifs ou nuls ; le programme s’arrête dès qu’on entre un nombre négatif. On suppose qu’il y a au moins un nombre positif."
  },
  {
   "title": "Niveau 2 — Ordre croissant",
   "text": "Lisez des entiers tant qu’ils sont en ordre croissant, puis affichez combien de valeurs croissantes ont été lues."
  },
  {
   "title": "Niveau 2 — Somme des deux précédents",
   "text": "Lisez des nombres et affichez-les tant que le dernier nombre lu est la somme des deux précédents."
  },
  {
   "title": "Niveau 3 — Calcul de e",
   "text": "Calculez e = 1 + 1/1! + 1/2! + 1/3! + … + 1/n!"
  },
  {
   "title": "Niveau 3 — Série alternée",
   "text": "Calculez x − x³/3! + x⁵/5! − x⁷/7! + … (c’est le développement de sin x)."
  },
  {
   "title": "Niveau 3 — Somme des chiffres répétée",
   "text": "Calculez la somme des chiffres d’un entier strictement positif et recommencez avec le résultat tant qu’il n’est pas compris entre 1 et 9, en affichant chaque somme. Le résultat final est le nombre entre 1 et 9 obtenu."
  },
  {
   "title": "Niveau 3 — PGCD",
   "text": "Trouvez le PGCD de deux entiers.",
   "solution": {
    "lang": "algo",
    "code": "Lire(a)\nLire(b)\nTantQue b <> 0 Faire\n   r ← a MOD b\n   a ← b\n   b ← r\nFinTantQue\nÉcrire(\"PGCD = \", a)",
    "explain": "Méthode d’Euclide par les restes : PGCD(84, 30) → (30, 24) → (24, 6) → (6, 0) = 6. Plus rapide que les soustractions successives."
   }
  }
 ]
};
export const repetitives2 = {
 "category": "exercices",
 "type": "serie",
 "chapter": "ch4",
 "level": "intermediaire",
 "minutes": 45,
 "title": "Structures répétitives (2) — étoiles et suite de Fibonacci",
 "description": "Rectangle et pyramide d’étoiles avec des boucles imbriquées, puis le n-ième terme de Fibonacci.",
 "file": {
  "url": "/docs/m102/structures-repetitives-2.pdf",
  "format": "PDF",
  "pages": 1
 },
 "items": [
  {
   "title": "Rectangle d’étoiles",
   "text": "Affichez un rectangle de 10 lignes contenant chacune 19 étoiles."
  },
  {
   "title": "Pyramide d’étoiles inversée",
   "text": "Chaque ligne fait 19 caractères (espaces ou étoiles) :\n```text\n*******************\n *****************\n  ***************\n   *************\n    ***********\n     *********\n      *******\n       *****\n        ***\n         *\n```"
  },
  {
   "title": "Suite de Fibonacci",
   "text": "Déterminez le terme Uₙ de la suite de Fibonacci : U₀ = 0, U₁ = 1 et Uₙ = Uₙ₋₁ + Uₙ₋₂ pour n ≥ 2."
  }
 ]
};
export const sablier = {
 "category": "exercices",
 "type": "serie",
 "chapter": "ch4",
 "level": "avance",
 "minutes": 150,
 "title": "Série : nombres parfaits, nombres amis, sablier et cerf-volant",
 "description": "6 exercices de boucles : propriétés des nombres, puis dessins en caractères (sablier, cerf-volant, triangle).",
 "note": "Deux petites erreurs du document d’origine sont corrigées ici : 6 est « parfait » (et non « abondant »), et la définition des nombres amis porte sur les diviseurs stricts. Corrections proposées par DEVHUB pour les exercices 1 et 3.",
 "file": {
  "url": "/docs/m102/serie-sablier.pdf",
  "format": "PDF",
  "pages": 2
 },
 "items": [
  {
   "title": "Nombre parfait",
   "text": "Demandez un entier strictement positif et affichez s’il est parfait, c’est-à-dire égal à la somme de ses diviseurs stricts (exemple : 6 = 1 + 2 + 3).\nAffichez ensuite tous les nombres parfaits inférieurs ou égaux à 100.",
   "solution": {
    "lang": "algo",
    "code": "Pour n ← 1 à 100 Faire\n   s ← 0\n   Pour d ← 1 à n - 1 Faire\n      Si n MOD d = 0 Alors\n         s ← s + d\n      FinSi\n   FinPour\n   Si s = n Alors\n      Écrire(n)\n   FinSi\nFinPour",
    "explain": "Entre 1 et 100, seuls 6 et 28 sont parfaits (28 = 1 + 2 + 4 + 7 + 14)."
   }
  },
  {
   "title": "Nombres amis",
   "text": "Demandez deux entiers strictement positifs a et b et affichez s’ils sont amis : la somme des diviseurs stricts de a vaut b, et celle de b vaut a.\nExemple : 220 et 284 sont amis (1 + 2 + 4 + 5 + 10 + 11 + 20 + 22 + 44 + 55 + 110 = 284 et 1 + 2 + 4 + 71 + 142 = 220)."
  },
  {
   "title": "Le sablier",
   "text": "L’utilisateur saisit une taille N qui doit être paire (on redemande sinon), puis on dessine le sablier. Exemple pour N = 8 :\n```text\n ---------\n \\       /\n  \\     /\n   \\   /\n    \\ /\n    / \\\n   /   \\\n  /     \\\n /       \\\n ---------\n```",
   "solution": {
    "lang": "algo",
    "code": "Algorithme Sablier\nVariables\n   N, i, j : Entier\nDébut\n   Répéter\n      Écrire(\"Donner la taille paire :\")\n      Lire(N)\n      Si N MOD 2 <> 0 Alors\n         Écrire(\"La taille doit être paire !\")\n      FinSi\n   Jusqu’à N MOD 2 = 0\n\n   // Ligne du haut : un espace puis N + 1 tirets\n   Écrire(\" \")\n   Pour j ← 1 à N + 1 Faire\n      Écrire(\"-\")\n   FinPour\n   RetourLigne\n\n   // Moitié haute : i espaces, \\, (N - 2i + 1) espaces, /\n   Pour i ← 1 à N DIV 2 Faire\n      Pour j ← 1 à i Faire\n         Écrire(\" \")\n      FinPour\n      Écrire(\"\\\")\n      Pour j ← 1 à N - 2 * i + 1 Faire\n         Écrire(\" \")\n      FinPour\n      Écrire(\"/\")\n      RetourLigne\n   FinPour\n\n   // Moitié basse : même chose en remontant, avec / puis \\\n   Pour i ← N DIV 2 à 1 Pas -1 Faire\n      Pour j ← 1 à i Faire\n         Écrire(\" \")\n      FinPour\n      Écrire(\"/\")\n      Pour j ← 1 à N - 2 * i + 1 Faire\n         Écrire(\" \")\n      FinPour\n      Écrire(\"\\\")\n      RetourLigne\n   FinPour\n\n   // Ligne du bas (identique à celle du haut)\n   Écrire(\" \")\n   Pour j ← 1 à N + 1 Faire\n      Écrire(\"-\")\n   FinPour\nFin",
    "explain": "Sur la ligne i de la moitié haute : i espaces, « \\ », N − 2i + 1 espaces, « / ». La moitié basse fait la même chose en sens inverse."
   }
  },
  {
   "title": "Le cerf-volant",
   "text": "Même principe avec une taille N paire. Exemple pour N = 8 :\n```text\n   /|\\\n  / | \\\n /  |  \\\n/   |   \\\n---- ----\n\\   |   /\n \\  |  /\n  \\ | /\n   \\|/\n```"
  },
  {
   "title": "Le PGCD",
   "text": "Calculez le plus grand diviseur commun de deux entiers saisis. Exemple : PGCD(15, 10) = 5."
  },
  {
   "title": "Triangle d’entiers",
   "text": "Affichez un triangle d’entiers selon N. Exemple pour N = 4 :\n```text\n1\n22\n333\n4444\n```"
  }
 ]
};
export const pour = {
 "category": "exercices",
 "type": "serie",
 "chapter": "ch4",
 "level": "intermediaire",
 "minutes": 150,
 "title": "Série 2 — les boucles Pour (10 exercices)",
 "description": "PGCD, PPCM, nombres premiers, chiffres d’un nombre, moyenne, minimum, maximum et occurrences.",
 "file": {
  "url": "/docs/m102/serie-2-boucles-pour.pdf",
  "format": "PDF",
  "pages": 1
 },
 "items": [
  {
   "title": "PGCD",
   "text": "Lisez deux entiers N et M et affichez leur plus grand diviseur commun."
  },
  {
   "title": "PPCM",
   "text": "Lisez deux entiers N et M et affichez leur plus petit multiple commun."
  },
  {
   "title": "Nombre premier",
   "text": "Lisez un entier et vérifiez s’il est premier ou non."
  },
  {
   "title": "Divisible par la somme de ses diviseurs",
   "text": "Lisez un entier N et vérifiez s’il est divisible par la somme de ses diviseurs compris entre 1 et N − 1."
  },
  {
   "title": "Nombre de chiffres",
   "text": "Lisez un entier N et calculez le nombre de chiffres qui le composent."
  },
  {
   "title": "Inverse d’un nombre",
   "text": "Lisez un entier N et affichez son inverse. Exemple : N = 137 → 731."
  },
  {
   "title": "Moyenne de 20 valeurs",
   "text": "Lisez 20 valeurs et affichez leur moyenne."
  },
  {
   "title": "Moyenne, maximum et minimum",
   "text": "Lisez 20 valeurs et affichez la moyenne, la valeur maximale et la valeur minimale."
  },
  {
   "title": "Avec les occurrences",
   "text": "Lisez 50 valeurs et affichez la moyenne, le maximum, le minimum, le nombre d’occurrences du maximum et celui du minimum."
  },
  {
   "title": "Première et dernière position du maximum",
   "text": "Lisez 50 valeurs et affichez la moyenne, le maximum, le minimum, ainsi que la position de la première et de la dernière occurrence du maximum."
  }
 ]
};
export const b12 = {
 "category": "exercices",
 "type": "serie",
 "chapter": "ch5",
 "level": "intermediaire",
 "minutes": 180,
 "title": "Activité B.12 — utiliser les tableaux (14 exercices)",
 "description": "Maximum et position, somme, factorielles, histogramme, permutation, recherche, palindrome, binaire, décalage, schtroumpf.",
 "note": "Corrections proposées par DEVHUB pour les exercices 11 et 14.",
 "file": {
  "url": "/docs/m102/activite-b12-tableaux.pdf",
  "format": "PDF",
  "pages": 2
 },
 "items": [
  {
   "title": "Maximum et position",
   "text": "Affichez la valeur maximale et sa position dans un tableau de 20 entiers saisis."
  },
  {
   "title": "Somme",
   "text": "Calculez la somme des éléments d’un tableau de 10 entiers."
  },
  {
   "title": "Factorielles",
   "text": "Lisez un tableau de 10 entiers et affichez, pour chaque case, sa factorielle."
  },
  {
   "title": "Positifs, nuls et négatifs",
   "text": "Stockez 10 valeurs dans un tableau et affichez le nombre de valeurs positives, nulles et négatives."
  },
  {
   "title": "Histogramme",
   "text": "Remplissez un tableau de 10 entiers strictement positifs, puis affichez un histogramme : la ligne i contient T[i] étoiles."
  },
  {
   "title": "Permutation",
   "text": "Stockez 10 valeurs puis permutez la dernière case avec la première, l’avant-dernière avec la deuxième, et ainsi de suite. Affichez le résultat."
  },
  {
   "title": "Recherche",
   "text": "Remplissez un tableau puis cherchez si un élément existe : affichez sa position, ou un message s’il est absent."
  },
  {
   "title": "Palindrome",
   "text": "Déterminez si un mot saisi est un palindrome."
  },
  {
   "title": "Mot miroir",
   "text": "Construisez le mot miroir d’un mot saisi (exemple : test → tset)."
  },
  {
   "title": "Décomposition binaire",
   "text": "Stockez dans un tableau de 16 entiers la décomposition binaire d’un entier positif ou nul."
  },
  {
   "title": "Décalage des zéros",
   "text": "Dans un tableau de dix entiers positifs ou nuls, décalez le contenu à chaque zéro rencontré (les zéros sont retirés) et complétez la fin du tableau par −1.\nExemple : 4 0 7 0 0 5 1 0 9 3 → 4 7 5 1 9 3 −1 −1 −1 −1",
   "solution": {
    "lang": "algo",
    "code": "k ← 1\nPour i ← 1 à 10 Faire\n   Si T[i] <> 0 Alors\n      T[k] ← T[i]\n      k ← k + 1\n   FinSi\nFinPour\nPour i ← k à 10 Faire\n   T[i] ← -1\nFinPour",
    "explain": "k indique la prochaine case libre : chaque valeur non nulle est recopiée à gauche, puis les cases restantes reçoivent −1. Un seul parcours suffit."
   }
  },
  {
   "title": "Notes au-dessus de la moyenne",
   "text": "Saisissez les notes d’une classe de 20 stagiaires, puis affichez combien de notes sont supérieures à la moyenne de la classe."
  },
  {
   "title": "Somme de deux tableaux",
   "text": "Construisez un tableau qui est la somme élément par élément de deux tableaux de même longueur.\n```text\nTableau 1 :  4  8  7  9  1  5  4  6\nTableau 2 :  7  6  5  2  1  3  7  4\nRésultat  : 11 14 12 11  2  8 11 10\n```"
  },
  {
   "title": "Le schtroumpf",
   "text": "Calculez le « schtroumpf » de deux tableaux : on multiplie chaque élément du tableau 1 par chaque élément du tableau 2, et on additionne le tout.\nExemple : T1 = 4 8 7 12 et T2 = 3 6 → 3×4 + 3×8 + 3×7 + 3×12 + 6×4 + 6×8 + 6×7 + 6×12 = 279",
   "solution": {
    "lang": "algo",
    "code": "S ← 0\nPour i ← 1 à N1 Faire\n   Pour j ← 1 à N2 Faire\n      S ← S + T1[i] * T2[j]\n   FinPour\nFinPour\nÉcrire(\"Schtroumpf = \", S)",
    "explain": "Deux boucles imbriquées : chaque couple (i, j) est visité une fois. Astuce : le résultat vaut aussi (somme de T1) × (somme de T2) = 31 × 9 = 279."
   }
  }
 ]
};
export const efm2425 = {
 "category": "exercices",
 "type": "probleme",
 "chapter": null,
 "level": "avance",
 "minutes": 120,
 "title": "Corrigé — EFM régional 2024-2025 (M102)",
 "description": "Minimum d’un tableau, moyenne de la dernière colonne d’une matrice, triangle d’étoiles dans une matrice, structure Employé et version Python.",
 "note": "Correction proposée par DEVHUB. Pensez à présenter vos algorithmes avec la même rigueur le jour de l’examen (déclarations, Début / Fin).",
 "file": {
  "url": "/docs/m102/efm-regional-2024-2025.pdf",
  "format": "PDF",
  "pages": 2
 },
 "items": [
  {
   "title": "Exercice 1 — élément minimal (4 pts)",
   "text": "Écrire une fonction qui accepte un tableau T d’entiers et sa dimension N, et qui recherche et affiche l’élément minimal.",
   "solution": {
    "lang": "algo",
    "code": "Fonction Minimum(T : Tableau[1..N] d’Entier, N : Entier) : Entier\nVariables\n   i, min : Entier\nDébut\n   min ← T[1]\n   Pour i ← 2 à N Faire\n      Si T[i] < min Alors\n         min ← T[i]\n      FinSi\n   FinPour\n   Écrire(\"Élément minimal : \", min)\n   Retourner min\nFin"
   }
  },
  {
   "title": "Exercice 2 — moyenne de la dernière colonne (4 pts)",
   "text": "Écrire une fonction qui accepte une matrice T d’entiers et ses dimensions L, C, et qui recherche et affiche la moyenne de la dernière colonne.",
   "solution": {
    "lang": "algo",
    "code": "Fonction MoyenneDerniereColonne(T : Tableau[1..L, 1..C] d’Entier, L, C : Entier) : Réel\nVariables\n   i, somme : Entier\n   moy : Réel\nDébut\n   somme ← 0\n   Pour i ← 1 à L Faire\n      somme ← somme + T[i, C]\n   FinPour\n   moy ← somme / L\n   Écrire(\"Moyenne de la dernière colonne : \", moy)\n   Retourner moy\nFin",
    "explain": "La dernière colonne a l’indice C : on parcourt seulement les lignes, la colonne reste fixe."
   }
  },
  {
   "title": "Exercice 3 — triangle d’étoiles (7 pts)",
   "text": "Écrire une procédure qui remplit puis affiche une matrice carrée de caractères de dimension L de la façon suivante (exemple L = 4) :\n```text\n      *\n    * *\n  * * *\n* * * *\n```",
   "solution": {
    "lang": "algo",
    "code": "Procédure TriangleEtoiles(L : Entier)\nVariables\n   M : Tableau[1..L, 1..L] de Caractère\n   i, j : Entier\nDébut\n   // Remplissage\n   Pour i ← 1 à L Faire\n      Pour j ← 1 à L Faire\n         Si j >= L - i + 1 Alors\n            M[i, j] ← '*'\n         Sinon\n            M[i, j] ← ' '\n         FinSi\n      FinPour\n   FinPour\n\n   // Affichage\n   Pour i ← 1 à L Faire\n      Pour j ← 1 à L Faire\n         Écrire(M[i, j], \" \")\n      FinPour\n      RetourLigne\n   FinPour\nFin",
    "explain": "Sur la ligne i, les colonnes j ≥ L − i + 1 contiennent une étoile : 1 étoile sur la ligne 1, L étoiles sur la ligne L. Le sujet demande de REMPLIR la matrice puis de l’AFFICHER : deux parcours distincts."
   }
  },
  {
   "title": "Exercice 4 — gestion des employés (25 pts)",
   "text": "Une société gère ses employés : numéro (entier), nom et prénom (caractères), salaire (réel).\na) Déclarer la structure Employé (5 pts)\nb) Déclarer la table de structures (5 pts)\nc) Écrire le code qui remplit la table (5 pts)\nd) Afficher la moyenne des salaires supérieurs à 20 000 DH (2,5 pts)\ne) Compter les employés dont le salaire est supérieur à 6 000 DH (2,5 pts)\nf) Coder le projet en Python (5 pts)",
   "solution": {
    "lang": "algo",
    "code": "// a) La structure\nStructure Employe\n   numero : Entier\n   nom : Chaîne\n   prenom : Chaîne\n   salaire : Réel\nFinStructure\n\n// b) La table de structures\nVariables\n   T : Tableau[1..100] de Employe\n   n, i, cpt, cpt6000 : Entier\n   somme : Réel\n\n// c) Remplissage\nÉcrire(\"Nombre d’employés :\")\nLire(n)\nPour i ← 1 à n Faire\n   Écrire(\"Employé \", i)\n   Lire(T[i].numero)\n   Lire(T[i].nom)\n   Lire(T[i].prenom)\n   Lire(T[i].salaire)\nFinPour\n\n// d) Moyenne des salaires supérieurs à 20 000 DH\nsomme ← 0\ncpt ← 0\nPour i ← 1 à n Faire\n   Si T[i].salaire > 20000 Alors\n      somme ← somme + T[i].salaire\n      cpt ← cpt + 1\n   FinSi\nFinPour\nSi cpt > 0 Alors\n   Écrire(\"Moyenne : \", somme / cpt)\nSinon\n   Écrire(\"Aucun salaire supérieur à 20 000 DH\")\nFinSi\n\n// e) Employés gagnant plus de 6 000 DH\ncpt6000 ← 0\nPour i ← 1 à n Faire\n   Si T[i].salaire > 6000 Alors\n      cpt6000 ← cpt6000 + 1\n   FinSi\nFinPour\nÉcrire(\"Employés au-dessus de 6 000 DH : \", cpt6000)",
    "explain": "Partie f) en Python :\n\n# Exercice 4 f) — gestion des employés en Python\nemployes = []\n\ndef remplir(n):\n    for i in range(n):\n        print(f\"Employé {i + 1}\")\n        e = {\n            \"numero\": int(input(\"  Numéro : \")),\n            \"nom\": input(\"  Nom : \"),\n            \"prenom\": input(\"  Prénom : \"),\n            \"salaire\": float(input(\"  Salaire : \")),\n        }\n        employes.append(e)\n\ndef moyenne_superieurs(seuil=20000):\n    salaires = [e[\"salaire\"] for e in employes if e[\"salaire\"] > seuil]\n    if salaires:\n        print(f\"Moyenne des salaires > {seuil} DH :\", sum(salaires) / len(salaires))\n    else:\n        print(f\"Aucun salaire supérieur à {seuil} DH\")\n\ndef compter_superieurs(seuil=6000):\n    return sum(1 for e in employes if e[\"salaire\"] > seuil)\n\nn = int(input(\"Nombre d'employés : \"))\nremplir(n)\nmoyenne_superieurs()\nprint(\"Employés gagnant plus de 6000 DH :\", compter_superieurs())\n\nAttention à la question d) : il faut diviser par le NOMBRE de salaires retenus, pas par le nombre total d’employés, et prévoir le cas où aucun salaire ne dépasse 20 000 DH."
   }
  }
 ]
};
export const efm2223 = {
 "category": "exercices",
 "type": "probleme",
 "chapter": null,
 "level": "avance",
 "minutes": 120,
 "title": "Corrigé — EFM 2022-2023, variante 1 (M102, Python)",
 "description": "QCM de 5 questions, puis 4 programmes Python : sommes paires et impaires, liste d’employés, statistiques d’un fichier, division protégée.",
 "note": "Correction proposée par DEVHUB. Chaque programme a été exécuté et vérifié.",
 "file": {
  "url": "/docs/m102/efm-2022-2023-v1.pdf",
  "format": "PDF",
  "pages": 1
 },
 "items": [
  {
   "title": "Partie théorique — QCM (5 pts)",
   "text": "1. Fonction pour lire l’entrée de l’utilisateur : a) prompt() b) input() c) read()\n2. Convertir une chaîne en entier : a) int(string) b) to_int(string) c) parse_int(string)\n3. Ajouter un élément à un dictionnaire : a) dictionary.add(key, value) b) dictionary.append(key, value) c) dictionary[key] = value\n4. Utiliser un module externe : a) import module b) include module c) use module\n5. Lever une exception : a) raise() b) throw() c) raise_error()",
   "solution": {
    "explain": "1 → b) input()   2 → a) int(string)   3 → c) dictionary[key] = value   4 → a) import module   5 → a) raise. Remarque : en Python, raise est un mot-clé et non une fonction ; on écrit raise ValueError(\"message\")."
   }
  },
  {
   "title": "Exercice 1 — sommes des pairs et des impairs (5 pts)",
   "text": "Demander une série d’entiers et afficher la somme des pairs et celle des impairs. Le programme s’arrête quand l’utilisateur saisit 0.",
   "solution": {
    "lang": "python",
    "code": "somme_pairs = 0\nsomme_impairs = 0\nn = int(input(\"Entrez un entier (0 pour arrêter) : \"))\nwhile n != 0:\n    if n % 2 == 0:\n        somme_pairs += n\n    else:\n        somme_impairs += n\n    n = int(input(\"Entrez un entier (0 pour arrêter) : \"))\nprint(\"Somme des pairs :\", somme_pairs)\nprint(\"Somme des impairs :\", somme_impairs)",
    "explain": "Avec 4, 7, 10, 3 puis 0 : somme des pairs = 14, somme des impairs = 10. Le 0 n’est jamais additionné car on le teste avant."
   }
  },
  {
   "title": "Exercice 2 — liste des employés (15 pts)",
   "text": "1. Saisir les employés (nom, âge, salaire) dans des dictionnaires ajoutés à la liste employes, jusqu’à ce que l’utilisateur tape « fin » (6 pts).\n2. Afficher les employés triés par nom (4 pts).\n3. Afficher les employés dont le salaire dépasse un seuil saisi (5 pts).",
   "solution": {
    "lang": "python",
    "code": "employes = []\n\n# 1. Saisie jusqu'à \"fin\"\nwhile True:\n    nom = input(\"Nom de l'employé (fin pour terminer) : \")\n    if nom.lower() == \"fin\":\n        break\n    age = int(input(\"Âge : \"))\n    salaire = float(input(\"Salaire : \"))\n    employes.append({\"nom\": nom, \"age\": age, \"salaire\": salaire})\n\n# 2. Liste triée par nom\nprint(\"Employés triés par nom :\")\nfor e in sorted(employes, key=lambda e: e[\"nom\"]):\n    print(f\"{e['nom']} - {e['age']} ans - {e['salaire']} DH\")\n\n# 3. Salaire supérieur à un seuil\nseuil = float(input(\"Seuil de salaire : \"))\nprint(f\"Employés gagnant plus de {seuil} DH :\")\nfor e in employes:\n    if e[\"salaire\"] > seuil:\n        print(e[\"nom\"], e[\"salaire\"])",
    "explain": "sorted(..., key=lambda e: e[\"nom\"]) trie la liste des dictionnaires selon la clé \"nom\" sans modifier la liste d’origine."
   }
  },
  {
   "title": "Exercice 3 — statistiques d’un fichier (10 pts)",
   "text": "Lire « fichier1.txt », compter les lignes, les mots et les caractères, puis écrire ces informations dans « resultat.txt ».",
   "solution": {
    "lang": "python",
    "code": "nb_lignes = 0\nnb_mots = 0\nnb_caracteres = 0\n\nwith open(\"fichier1.txt\", \"r\", encoding=\"utf-8\") as f:\n    for ligne in f:\n        nb_lignes += 1\n        nb_mots += len(ligne.split())\n        nb_caracteres += len(ligne)\n\nwith open(\"resultat.txt\", \"w\", encoding=\"utf-8\") as r:\n    r.write(f\"Lignes : {nb_lignes}\\n\")\n    r.write(f\"Mots : {nb_mots}\\n\")\n    r.write(f\"Caractères : {nb_caracteres}\\n\")\n\nprint(\"Résultats écrits dans resultat.txt\")",
    "explain": "Avec with, les fichiers sont fermés automatiquement. len(ligne) compte aussi le retour à la ligne : retirez-le avec ligne.rstrip(\"\\n\") si votre formateur ne veut pas le compter."
   }
  },
  {
   "title": "Exercice 4 — division protégée (5 pts)",
   "text": "Demander deux nombres et diviser le premier par le second, en gérant le cas où le second vaut 0 ou n’est pas un entier.",
   "solution": {
    "lang": "python",
    "code": "try:\n    a = int(input(\"Premier nombre : \"))\n    b = int(input(\"Second nombre : \"))\n    print(\"Résultat :\", a / b)\nexcept ValueError:\n    print(\"Erreur : vous devez saisir des nombres entiers.\")\nexcept ZeroDivisionError:\n    print(\"Erreur : division par zéro impossible.\")",
    "explain": "ValueError couvre une saisie qui n’est pas un entier, ZeroDivisionError la division par 0. On attrape chaque erreur précise plutôt que toutes les erreurs."
   }
  }
 ]
};
export const etudiants = {
 "category": "exercices",
 "type": "probleme",
 "chapter": null,
 "level": "avance",
 "minutes": 60,
 "title": "Corrigé — exercice d’EFM Python : gestion des étudiants (24 pts)",
 "description": "Un programme complet avec un menu : ajout, affichage, moyenne, modification de note et export CSV des admis.",
 "note": "Correction proposée par DEVHUB, testée avec plusieurs étudiants.",
 "file": {
  "url": "/docs/m102/efm-exercice-python-gestion-etudiants.pdf",
  "format": "PDF",
  "pages": 1
 },
 "items": [
  {
   "title": "Gestion des étudiants",
   "text": "Un étudiant a un code d’inscription, un nom, une spécialité (informatique, physique, chimie…) et une note finale. Les étudiants sont stockés dans un dictionnaire Etudiants.\nÉcrire un programme complet, sous forme de fonctions, qui affiche ce menu (2 pts) :\n1 — Ajouter un nouvel étudiant (4 pts)\n2 — Afficher tous les étudiants (4 pts)\n3 — Afficher la moyenne des notes des étudiants de Développement (4 pts)\n4 — Modifier la note d’un étudiant dont le code est saisi (4 pts)\n5 — Exporter la liste des étudiants admis vers un fichier CSV (4 pts)\n6 — Quitter (2 pts)",
   "solution": {
    "lang": "python",
    "code": "import csv\n\nEtudiants = {}  # code → {\"nom\": ..., \"specialite\": ..., \"note\": ...}\n\ndef afficher_menu():\n    print(\"*\" * 20, \"Gestion des étudiants\", \"*\" * 20)\n    print(\"1 - Ajouter un nouvel étudiant\")\n    print(\"2 - Afficher tous les étudiants\")\n    print(\"3 - Afficher la moyenne des notes des étudiants de Développement\")\n    print(\"4 - Modifier la note d'un étudiant\")\n    print(\"5 - Exporter la liste des étudiants admis vers un fichier CSV\")\n    print(\"6 - Quitter\")\n\ndef ajouter_etudiant():\n    code = input(\"Code : \")\n    if code in Etudiants:\n        print(\"Ce code existe déjà.\")\n        return\n    nom = input(\"Nom : \")\n    specialite = input(\"Spécialité : \")\n    note = float(input(\"Note : \"))\n    Etudiants[code] = {\"nom\": nom, \"specialite\": specialite, \"note\": note}\n    print(\"Étudiant ajouté.\")\n\ndef afficher_etudiants():\n    if not Etudiants:\n        print(\"Aucun étudiant.\")\n    for code, e in Etudiants.items():\n        print(f\"{code} | {e['nom']} | {e['specialite']} | {e['note']}\")\n\ndef moyenne_specialite(specialite=\"Développement\"):\n    notes = [e[\"note\"] for e in Etudiants.values() if e[\"specialite\"].lower() == specialite.lower()]\n    if notes:\n        print(f\"Moyenne en {specialite} :\", round(sum(notes) / len(notes), 2))\n    else:\n        print(f\"Aucun étudiant en {specialite}.\")\n\ndef modifier_note():\n    code = input(\"Code de l'étudiant : \")\n    if code in Etudiants:\n        Etudiants[code][\"note\"] = float(input(\"Nouvelle note : \"))\n        print(\"Note modifiée.\")\n    else:\n        print(\"Code introuvable.\")\n\ndef exporter_admis(fichier=\"admis.csv\"):\n    with open(fichier, \"w\", newline=\"\", encoding=\"utf-8\") as f:\n        w = csv.writer(f)\n        w.writerow([\"code\", \"nom\", \"specialite\", \"note\"])\n        for code, e in Etudiants.items():\n            if e[\"note\"] >= 10:\n                w.writerow([code, e[\"nom\"], e[\"specialite\"], e[\"note\"]])\n    print(\"Liste des admis exportée dans\", fichier)\n\nwhile True:\n    afficher_menu()\n    choix = input(\"Taper le numéro de l'opération à réaliser : \")\n    if choix == \"1\":\n        ajouter_etudiant()\n    elif choix == \"2\":\n        afficher_etudiants()\n    elif choix == \"3\":\n        moyenne_specialite()\n    elif choix == \"4\":\n        modifier_note()\n    elif choix == \"5\":\n        exporter_admis()\n    elif choix == \"6\":\n        print(\"Au revoir !\")\n        break\n    else:\n        print(\"Choix invalide.\")",
    "explain": "Chaque option du menu est une fonction : c’est exactement ce que demande l’énoncé (« sous forme de fonctions »). Le dictionnaire Etudiants utilise le code comme clé, ce qui rend la recherche (option 4) immédiate. Un étudiant est considéré admis avec une note ≥ 10."
   }
  }
 ]
};
export const ctrl1 = {
 "category": "exercices",
 "type": "probleme",
 "chapter": null,
 "level": "intermediaire",
 "minutes": 60,
 "title": "Corrigé — Contrôle n°1 M102 (algorithme et Python)",
 "description": "Calculs avec conditions en algorithme (dont un Selon), puis les mêmes réflexes en Python : reste, résistances, fonction par morceaux.",
 "note": "Correction proposée par DEVHUB.",
 "file": {
  "url": "/docs/m102/controle-1-m102.pdf",
  "format": "PDF",
  "pages": 1
 },
 "items": [
  {
   "title": "Algorithme 1 — calcul de k",
   "text": "Calculer et afficher k = (3a − 2c) / (b − 1).",
   "solution": {
    "lang": "algo",
    "code": "Lire(a)\nLire(b)\nLire(c)\nSi b = 1 Alors\n   Écrire(\"Calcul impossible : division par zéro\")\nSinon\n   k ← (3 * a - 2 * c) / (b - 1)\n   Écrire(\"k = \", k)\nFinSi",
    "explain": "Le piège : si b vaut 1, le dénominateur est nul. Un correcteur attend ce test."
   }
  },
  {
   "title": "Algorithme 2 — calcul de t",
   "text": "Calculer t en fonction de x : t = 3x − 2 si x est un multiple de 3, sinon t = x + 1.",
   "solution": {
    "lang": "algo",
    "code": "Lire(x)\nSi x MOD 3 = 0 Alors\n   t ← 3 * x - 2\nSinon\n   t ← x + 1\nFinSi\nÉcrire(\"t = \", t)"
   }
  },
  {
   "title": "Algorithme 3 — niveaux de formation avec Selon",
   "text": "Afficher l’un des 4 niveaux de la formation professionnelle (Technicien spécialisé, Technicien, Qualification, Spécialisation) selon le choix de l’utilisateur, avec la structure Selon.",
   "solution": {
    "lang": "algo",
    "code": "Écrire(\"1 : Technicien spécialisé  2 : Technicien  3 : Qualification  4 : Spécialisation\")\nLire(choix)\nSelon choix Faire\n   1 : Écrire(\"Technicien spécialisé\")\n   2 : Écrire(\"Technicien\")\n   3 : Écrire(\"Qualification\")\n   4 : Écrire(\"Spécialisation\")\n   Sinon : Écrire(\"Choix invalide\")\nFinSelon"
   }
  },
  {
   "title": "Python 1 — reste d’une division",
   "text": "Calculer et afficher le reste r de la division d’un entier x par un entier y.",
   "solution": {
    "lang": "python",
    "code": "x = int(input(\"x : \"))\ny = int(input(\"y : \"))\nif y == 0:\n    print(\"Division par zéro impossible\")\nelse:\n    r = x % y\n    print(\"Le reste de\", x, \"par\", y, \"est\", r)",
    "explain": "L’opérateur % donne le reste de la division entière : 17 % 5 = 2."
   }
  },
  {
   "title": "Python 2 — résistance équivalente",
   "text": "Calculer la résistance équivalente re de deux résistances r1 et r2 : re = r1 + r2 en série, re = (r1 × r2) / (r1 + r2) en parallèle. Donner le résultat en ohms, avec un menu.",
   "solution": {
    "lang": "python",
    "code": "r1 = float(input(\"r1 (en ohms) : \"))\nr2 = float(input(\"r2 (en ohms) : \"))\nprint(\"1 - Montage en série\")\nprint(\"2 - Montage en parallèle\")\nchoix = input(\"Votre choix : \")\nif choix == \"1\":\n    re = r1 + r2\n    print(\"Résistance équivalente :\", re, \"Ω\")\nelif choix == \"2\":\n    re = (r1 * r2) / (r1 + r2)\n    print(\"Résistance équivalente :\", round(re, 2), \"Ω\")\nelse:\n    print(\"Choix invalide\")",
    "explain": "Deux résistances de 100 Ω donnent 200 Ω en série et 50 Ω en parallèle."
   }
  },
  {
   "title": "Python 3 — fonction f",
   "text": "Calculer f en fonction de a : f = √(2a) − 3 si a ≥ 5, f = a − 1 si a < 5.",
   "solution": {
    "lang": "python",
    "code": "import math\n\na = float(input(\"a : \"))\nif a >= 5:\n    f = math.sqrt(2 * a) - 3\nelse:\n    f = a - 1\nprint(\"f =\", f)",
    "explain": "math.sqrt calcule la racine carrée. Avec a = 8 : √16 − 3 = 1 ; avec a = 3 : 3 − 1 = 2."
   }
  }
 ]
};
