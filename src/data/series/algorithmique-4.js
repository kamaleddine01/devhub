// Séries du formateur — Algorithmique : tableaux, fonctions et tableaux 2D.
import { drive } from './util.js';

const T = (title, text) => ({ title, text });

export const tableaux = {
  category: 'exercices', type: 'serie', chapter: 'ch5', level: 'debutant', minutes: 200,
  title: 'Exercices sur les tableaux en algorithme (20 exercices)',
  description: 'Déclaration, remplissage, parcours, recherche, opérations, puis matrices (tableaux à deux dimensions).',
  note: 'Corrections proposées par DEVHUB pour les exercices 1, 7, 11 et 20.',
  file: drive('1qhJs6FfbQeyMLo2qes_W8HooNj54nUCL', 'Word'),
  items: [
    { ...T('Déclaration de tableaux', 'Déclarez :\n• un tableau T de 50 entiers ;\n• un tableau Noms de 100 chaînes de caractères ;\n• un tableau Moyennes de 30 réels ;\n• un tableau Presences de 25 booléens.'),
      solution: { lang: 'algo', code: 'Variables\n   T : Tableau[1..50] de Entier\n   Noms : Tableau[1..100] de Chaîne\n   Moyennes : Tableau[1..30] de Réel\n   Presences : Tableau[1..25] de Booléen', explain: 'Selon la notation de votre formateur, on écrit aussi T[50] : Entier. L’important est d’indiquer la taille et le type des éléments.' } },
    T('Remplissage', 'Remplissez un tableau T de 20 entiers avec des valeurs saisies au clavier.'),
    T('Affichage', 'Affichez tous les éléments d’un tableau T de 15 réels.'),
    T('Somme des éléments', 'Calculez et affichez la somme des éléments d’un tableau T de N entiers (N est une constante égale à 50).'),
    T('Moyenne des éléments', 'Calculez et affichez la moyenne des éléments d’un tableau Notes de 30 réels.'),
    T('Recherche du maximum', 'Recherchez et affichez le maximum d’un tableau T de 40 entiers.'),
    { ...T('Minimum et sa position', 'Recherchez le minimum d’un tableau T de 25 réels ainsi que sa position (indice).'),
      solution: { lang: 'algo', code: 'min ← T[1]\npos ← 1\nPour i ← 2 à 25 Faire\n   Si T[i] < min Alors\n      min ← T[i]\n      pos ← i\n   FinSi\nFinPour\nÉcrire("Minimum : ", min, " à la position ", pos)', explain: 'On mémorise l’indice en même temps que la valeur. Avec <, en cas d’égalité, c’est la première position qui est gardée.' } },
    T('Éléments positifs', 'Comptez et affichez le nombre d’éléments positifs d’un tableau T de 50 entiers.'),
    T('Éléments pairs', 'Comptez et affichez le nombre d’éléments pairs d’un tableau T de 30 entiers.'),
    T('Recherche d’un élément', 'Recherchez si un élément X saisi au clavier existe dans un tableau T de 20 entiers. Affichez « Trouvé » ou « Non trouvé ».'),
    { ...T('Inversion d’un tableau', 'Inversez les éléments d’un tableau T de N entiers.\nExemple : [1, 2, 3, 4, 5] devient [5, 4, 3, 2, 1].'),
      solution: { lang: 'algo', code: 'Pour i ← 1 à N DIV 2 Faire\n   tmp ← T[i]\n   T[i] ← T[N - i + 1]\n   T[N - i + 1] ← tmp\nFinPour', explain: 'On échange les éléments deux à deux en s’arrêtant au milieu : si l’on allait jusqu’à N, on remettrait tout dans l’ordre initial.' } },
    T('Copie d’un tableau', 'Copiez tous les éléments d’un tableau T1 de 30 entiers dans un tableau T2 de même taille.'),
    T('Multiplication par un coefficient', 'Multipliez tous les éléments d’un tableau T de 20 réels par un coefficient K saisi au clavier, puis affichez le tableau modifié.'),
    T('Tableau des carrés', 'Remplissez un tableau T de 15 entiers avec les carrés des nombres de 1 à 15, puis affichez-le.\nExemple : T[1] = 1, T[2] = 4, T[3] = 9, …, T[15] = 225.'),
    T('Fusion de deux tableaux', 'Fusionnez T1 et T2 (10 entiers chacun) dans T3 (20 entiers) : T1 occupe les 10 premières positions, T2 les 10 dernières.'),
    T('Matrice — remplissage', 'Remplissez une matrice M de 4 lignes et 5 colonnes (entiers) avec des valeurs saisies au clavier.'),
    T('Matrice — affichage', 'Affichez une matrice M de 3 lignes et 4 colonnes (réels) sous forme de tableau.'),
    T('Matrice — somme des éléments', 'Calculez la somme de tous les éléments d’une matrice M de 5 lignes et 6 colonnes.'),
    T('Matrice — somme par ligne', 'Calculez et affichez la somme de chaque ligne d’une matrice M de 4 lignes et 5 colonnes.'),
    { ...T('Transposition', 'Transposez une matrice M de 3 lignes et 4 colonnes dans une matrice MT de 4 lignes et 3 colonnes : si M[i, j] = 5, alors MT[j, i] = 5.'),
      solution: { lang: 'algo', code: 'Pour i ← 1 à 3 Faire\n   Pour j ← 1 à 4 Faire\n      MT[j, i] ← M[i, j]\n   FinPour\nFinPour', explain: 'Il suffit de parcourir M et d’inverser les indices lors de l’écriture dans MT.' } },
  ],
};

export const fonctionsTableaux = {
  category: 'exercices', type: 'serie', chapter: 'ch7', level: 'avance', minutes: 240,
  title: 'Nouveaux exercices — fonctions et tableaux (8 problèmes)',
  description: 'Des problèmes complets à découper en fonctions : notes d’une classe, températures, mots les plus fréquents, matrices de ventes.',
  note: 'Ces exercices se font en algorithme puis en Python. Correction proposée par DEVHUB pour l’exercice 6.',
  file: drive('1ik7NzVENQhIClQhBq_slv4s3TPZPYI1o', 'Word'),
  items: [
    T('Moyenne avec une fonction', 'Saisissez 5 entiers dans un tableau, puis calculez leur moyenne avec une fonction. Affichez le résultat.'),
    T('Gestion des notes d’une classe', 'Écrivez des fonctions pour :\n• saisir les notes de N étudiants (entre 0 et 20) ;\n• afficher toutes les notes ;\n• calculer la moyenne de la classe ;\n• trouver la note maximale et minimale ;\n• compter les étudiants qui ont la moyenne (note ≥ 10).'),
    T('Températures mensuelles', 'Écrivez des fonctions pour :\n• saisir les températures de N jours (entre −50 °C et 50 °C) ;\n• afficher toutes les températures ;\n• calculer la température moyenne ;\n• identifier les jours de gel (température < 0 °C) ;\n• déterminer l’amplitude thermique (max − min).'),
    T('Mot le plus fréquent', '1. Demandez une phrase.\n2. Transformez-la en liste de mots.\n3. Écrivez une fonction qui compte, avec une boucle, combien de fois un mot apparaît.\n4. Écrivez une fonction qui trouve le mot le plus fréquent.\n5. Affichez ce mot et son nombre d’occurrences.'),
    T('Modifier un tableau 2D', 'Écrivez l’algorithme et le programme Python qui remplacent tous les éléments pairs d’un tableau 2D par leur carré.'),
    { ...T('Somme de la diagonale', 'Écrivez une fonction somme_diagonale(mat) qui reçoit une matrice carrée et retourne la somme de sa diagonale principale.\n```python\nmat = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9],\n]\n```\nDiagonale = [1, 5, 9], somme = 15.'),
      solution: { lang: 'python', code: 'def somme_diagonale(mat):\n    somme = 0\n    for i in range(len(mat)):\n        somme += mat[i][i]\n    return somme\n\nprint(somme_diagonale([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))  # 15', explain: 'Sur la diagonale principale, l’indice de ligne et l’indice de colonne sont égaux : mat[i][i].' } },
    T('Ventes trimestrielles', 'Chaque ligne est un vendeur, chaque colonne un trimestre (T1 à T4), en milliers d’euros :\n```python\nventes = [\n    [12, 15, 10, 18],  # Alice\n    [20, 22, 19, 25],  # Bob\n    [10, 10, 12, 11],  # Charlie\n    [15, 14, 18, 16],  # David\n]\n```\n1. Affichez le tableau sous forme de grille alignée.\n2. Retournez la liste des totaux par vendeur (somme de chaque ligne).\n3. Retournez la liste des totaux par trimestre (somme de chaque colonne).\n4. Trouvez la meilleure vente et ses coordonnées (vendeur et trimestre).'),
    T('Gestion d’un café', 'Chaque ligne est un jour (lundi à dimanche), chaque colonne un produit (Café, Thé, Jus, Sandwich) :\n```python\nventes = [\n    [45, 30, 20, 15], [50, 35, 25, 18], [40, 28, 22, 12], [55, 40, 30, 20],\n    [60, 45, 35, 25], [70, 50, 40, 30], [65, 48, 38, 28],\n]\njours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]\nproduits = ["Café", "Thé", "Jus", "Sandwich"]\n```\nÉcrivez :\n• afficher_tableau(ventes, jours, produits) : affichage lisible, jours en ligne et produits en colonne ;\n• ventes_jour(ventes, jour) : liste des ventes du jour, ou « Jour inconnu » ;\n• produit_plus_vendu(ventes, produits) : produit le plus vendu sur la semaine (le premier en cas d’égalité) ;\n• jour_meilleure_vente(ventes, jours) : jour au total le plus élevé ;\n• ajouter_vente(ventes, jour, produit, quantite) : ajoute la quantité, affiche « Erreur : jour/produit invalide » ou « Quantité invalide » si besoin.'),
  ],
};
