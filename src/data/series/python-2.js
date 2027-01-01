// Série du formateur — Python : les tableaux (listes), en algorithme puis en Python.
import { drive } from './util.js';

const T = (title, text, solution) => (solution ? { title, text, solution } : { title, text });
const py = (code, explain) => ({ lang: 'python', code, explain });

export const tableauxPython = {
  category: 'exercices', type: 'serie', chapter: 'ch4', level: 'debutant', minutes: 300,
  title: 'Exercices sur les tableaux en algorithme et en Python (30 exercices)',
  description: 'Six sections : déclaration et accès, parcours, opérations (append, insert, remove…), calculs, recherche et filtrage, tableaux 2D.',
  note: 'Pour chaque exercice : écrivez d’abord l’algorithme, puis le code Python. Corrections Python proposées par DEVHUB pour les exercices 5, 8, 18, 23, 27 et 30.',
  file: drive('19JED9RSelU-ngINBk-kVasVSIPYfrlnp', 'Word'),
  items: [
    T('Déclaration simple', 'Déclarez un tableau temperatures contenant 18, 22, 19, 25, 21, puis affichez-le.'),
    T('Accès par indice', 'Soit couleurs = "rouge", "bleu", "vert", "jaune", "orange". Affichez la première, la troisième et la dernière couleur.'),
    T('Taille du tableau', 'Créez un tableau prenoms de 7 prénoms et affichez son nombre d’éléments.'),
    T('Modification d’un élément', 'Soit notes = 12, 15, 8, 14, 10. Remplacez la note d’indice 2 (8) par 18 et affichez le tableau.'),
    T('Indices négatifs (Python)', 'Soit jours = "lundi", "mardi", "mercredi", "jeudi", "vendredi". Affichez le dernier et l’avant-dernier jour : en algorithme avec un calcul d’indice, en Python avec des indices négatifs.', py('jours = ["lundi", "mardi", "mercredi", "jeudi", "vendredi"]\nprint(jours[-1])  # vendredi\nprint(jours[-2])  # jeudi', 'En algorithme, on calcule l’indice : jours[taille - 1] et jours[taille - 2] (indices à partir de 0).')),
    T('Tableau vide', 'Créez un tableau vide resultats et vérifiez qu’il est vide en affichant sa taille.'),
    T('Parcours avec Pour chaque', 'Parcourez nombres = 5, 10, 15, 20, 25 avec une boucle « Pour chaque » / for et affichez chaque nombre.'),
    T('Parcours avec indices', 'Parcourez villes = "Paris", "Lyon", "Marseille", "Toulouse" avec les indices et affichez :\n```text\nVille 1 : Paris\nVille 2 : Lyon\n...\n```', py('villes = ["Paris", "Lyon", "Marseille", "Toulouse"]\nfor i in range(len(villes)):\n    print(f"Ville {i + 1} : {villes[i]}")', 'Les indices commencent à 0 : on affiche i + 1 pour numéroter à partir de 1.')),
    T('Parcours avec TantQue / while', 'Parcourez ages = 25, 30, 22, 28, 35 avec TantQue (algorithme) / while (Python).'),
    T('Affichage inversé', 'Parcourez lettres = "A", "B", "C", "D", "E" de la fin vers le début.'),
    T('Parcours avec condition', 'Dans prix = 15.5, 22.0, 8.75, 30.0, 12.5, affichez uniquement les prix supérieurs à 15.'),
    T('Comptage', 'Comptez les « oui » dans reponses = "oui", "non", "oui", "oui", "non", "oui".'),
    T('Ajout à la fin', 'Ajoutez « fraise » à la fin de fruits = "pomme", "banane", "orange" (Ajouter / append).'),
    T('Insertion', 'Insérez 25 à l’indice 2 de nombres = 10, 20, 30, 40 (Insérer / insert).'),
    T('Suppression par valeur', 'Supprimez la première occurrence de « chien » dans animaux = "chat", "chien", "lapin", "chien", "oiseau" (Supprimer / remove).'),
    T('Suppression par indice', 'Supprimez l’élément d’indice 3 (avril) de mois = "janvier", "février", "mars", "avril", "mai" (SupprimerÀ / del ou pop).'),
    T('Vider un tableau', 'Videz scores = 100, 85, 92, 78, 95 et vérifiez qu’il est vide (Vider / clear).'),
    T('Copie de tableau', 'Copiez original = 1, 2, 3, 4, 5 dans copie, mettez le premier élément de copie à 10, puis affichez les deux tableaux pour vérifier qu’ils sont indépendants.', py('original = [1, 2, 3, 4, 5]\ncopie = original.copy()\ncopie[0] = 10\nprint(original)  # [1, 2, 3, 4, 5]\nprint(copie)     # [10, 2, 3, 4, 5]', 'Avec copie = original (sans .copy()), les deux noms désigneraient la même liste et original serait aussi modifié.')),
    T('Somme', 'Calculez la somme de valeurs = 12, 8, 15, 22, 5 avec une boucle et un accumulateur.'),
    T('Moyenne', 'Calculez la moyenne de notes = 14, 16, 12, 18, 15, arrondie à 2 décimales.'),
    T('Maximum', 'Trouvez la température maximale de temperatures = 18, 25, 22, 30, 19, 28 avec une variable max.'),
    T('Minimum', 'Trouvez la distance minimale de distances = 5.2, 3.8, 7.1, 2.5, 6.0 avec une variable min.'),
    T('Maximum et minimum avec positions', 'Dans scores = 85, 92, 78, 95, 88, trouvez le maximum et le minimum avec leurs indices.', py('scores = [85, 92, 78, 95, 88]\nmaxi, pos_max = scores[0], 0\nmini, pos_min = scores[0], 0\nfor i in range(1, len(scores)):\n    if scores[i] > maxi:\n        maxi, pos_max = scores[i], i\n    if scores[i] < mini:\n        mini, pos_min = scores[i], i\nprint("Max :", maxi, "à l’indice", pos_max)  # 95 à l’indice 3\nprint("Min :", mini, "à l’indice", pos_min)  # 78 à l’indice 2', 'On évite de nommer les variables max et min : ce sont des fonctions de Python qu’on masquerait.')),
    T('Produit', 'Calculez le produit de facteurs = 2, 3, 4, 5 (résultat 120) avec un accumulateur initialisé à 1.'),
    T('Recherche simple', 'Vérifiez si « Clara » est dans prenoms = "Alice", "Bob", "Clara", "David", "Emma" avec une boucle et un booléen.'),
    T('Position d’un élément', 'Recherchez l’indice de 30 dans nombres = 10, 20, 30, 40, 50 avec une boucle.'),
    T('Filtrer les pairs', 'Créez un nouveau tableau contenant uniquement les nombres pairs de 12, 7, 18, 5, 22, 9, 14.', py('nombres = [12, 7, 18, 5, 22, 9, 14]\npairs = []\nfor n in nombres:\n    if n % 2 == 0:\n        pairs.append(n)\nprint(pairs)  # [12, 18, 22, 14]', 'Le tableau d’origine n’est pas modifié : on construit un nouveau tableau avec append.')),
    T('Filtrer avec une condition', 'Créez un tableau des âges compris entre 18 et 25 inclus, à partir de 15, 22, 17, 30, 12, 25, 19.'),
    T('Tableau 2D', 'Notes de 3 élèves sur 3 matières :\n```python\nnotes = [\n    [15, 18, 12],  # Élève 1\n    [14, 16, 13],  # Élève 2\n    [18, 19, 15],  # Élève 3\n]\n```\na) Affichez la note de l’élève 2 en matière 3.\nb) Mettez la note de l’élève 1 en matière 2 à 20.\nc) Affichez toutes les notes de l’élève 3.'),
    T('Défi — inversion sur place', 'Inversez nombres = 1, 2, 3, 4, 5, 6, 7, 8 sans créer de nouveau tableau, en échangeant les éléments symétriques.\nRésultat attendu : [8, 7, 6, 5, 4, 3, 2, 1]', py('nombres = [1, 2, 3, 4, 5, 6, 7, 8]\nn = len(nombres)\nfor i in range(n // 2):\n    nombres[i], nombres[n - 1 - i] = nombres[n - 1 - i], nombres[i]\nprint(nombres)  # [8, 7, 6, 5, 4, 3, 2, 1]', 'L’élément i s’échange avec l’élément n − 1 − i. On s’arrête à la moitié, sinon on remettrait le tableau dans l’ordre.')),
  ],
};
