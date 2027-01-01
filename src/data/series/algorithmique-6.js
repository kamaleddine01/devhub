// Ressources M102 envoyées le 26 décembre 2026 : conditions, fonctions et procédures, portée des variables.
export const conditions = {
 "category": "exercices",
 "type": "serie",
 "chapter": "ch3",
 "level": "debutant",
 "minutes": 300,
 "title": "Série du formateur — conditions (40 exercices)",
 "description": "Du Si simple au Selon : majorité, mentions, remises, bissextile, tarifs, prêt, frais de port, menus. Chaque énoncé donne des exemples d’entrée et de sortie.",
 "note": "Corrections proposées par DEVHUB pour les exercices 14, 20, 23, 24 et 33, vérifiées avec les exemples de l’énoncé.",
 "file": {
  "url": "https://drive.google.com/file/d/1a2UHjighVnLOUJlNnadRoKErRjwiZsnM/view",
  "format": "PDF"
 },
 "items": [
  {
   "title": "Vérifier la Majorité",
   "text": "Écrire un algorithme qui demande l'âge d'une personne et affiche \"Majeur\" si l'âge est supérieur ou égal à 18.\nExemples :\n• Entrée : 20 -> Sortie : Majeur\n• Entrée : 15 -> Sortie : (rien)"
  },
  {
   "title": "Nombre Positif",
   "text": "Écrire un algorithme qui demande un nombre et affiche \"Positif\" si le nombre est strictement supérieur à 0.\nExemples :\n• Entrée : 5 -> Sortie : Positif\n• Entrée : -3 -> Sortie : (rien)"
  },
  {
   "title": "Mot de Passe Simple",
   "text": "Écrire un algorithme qui demande un mot de passe. Si le mot de passe est \"secret\", afficher \"Accès autorisé\".\nExemples :\n• Entrée : secret -> Sortie : Accès autorisé\n• Entrée : faux -> Sortie : (rien)"
  },
  {
   "title": "Température Chaude",
   "text": "Écrire un algorithme qui demande une température en degrés Celsius et affiche \"Il fait chaud\" si la température est supérieure à 25.\nExemples :\n• Entrée : 28 -> Sortie : Il fait chaud\n• Entrée : 20 -> Sortie : (rien)"
  },
  {
   "title": "Produit en Stock",
   "text": "Écrire un algorithme qui demande la quantité d'un produit en stock. Si la quantité est supérieure à 0, afficher \"Produit disponible\".\nExemples :\n• Entrée : 10 -> Sortie : Produit disponible\n• Entrée : 0 -> Sortie : (rien)"
  },
  {
   "title": "Nombre Pair",
   "text": "Écrire un algorithme qui demande un nombre entier et affiche \"Pair\" si le nombre est pair.\nExemples :\n• Entrée : 4 -> Sortie : Pair\n• Entrée : 7 -> Sortie : (rien)"
  },
  {
   "title": "Réussite à l'Examen",
   "text": "Écrire un algorithme qui demande la note d'un étudiant. Si la note est supérieure ou égale à 10, afficher \"Admis\".\nExemples :\n• Entrée : 12 -> Sortie : Admis\n• Entrée : 8 -> Sortie : (rien)"
  },
  {
   "title": "Réduction Simple",
   "text": "Écrire un algorithme qui demande le prix d'un article. Si le prix est supérieur à 100, afficher \"Vous avez droit à une réduction\".\nExemples :\n• Entrée : 120 -> Sortie : Vous avez droit à une réduction\n• Entrée : 80 -> Sortie : (rien)"
  },
  {
   "title": "Accès au Contenu",
   "text": "Écrire un algorithme qui demande si l'utilisateur est abonné (oui/non). Si la réponse est \"oui\", afficher \"Accès au contenu premium\".\nExemples :\n• Entrée : oui -> Sortie : Accès au contenu premium\n• Entrée : non -> Sortie : (rien)"
  },
  {
   "title": "Vitesse Excessive",
   "text": "Écrire un algorithme qui demande la vitesse d'un véhicule. Si la vitesse est supérieure à 90 km/h, afficher \"Vitesse excessive\".\nExemples :\n• Entrée : 100 -> Sortie : Vitesse excessive\n• Entrée : 80 -> Sortie : (rien)"
  },
  {
   "title": "Nombre Positif ou Négatif",
   "text": "Écrire un algorithme qui demande un nombre et affiche \"Positif\" s'il est supérieur à 0, \"Négatif\" s'il est inférieur à 0, et \"Zéro\" s'il est égal à 0.\nExemples :\n• Entrée : 5 -> Sortie : Positif\n• Entrée : -3 -> Sortie : Négatif\n• Entrée : 0 -> Sortie : Zéro"
  },
  {
   "title": "Catégorie d'Âge",
   "text": "Écrire un algorithme qui demande l'âge d'une personne et affiche sa catégorie :\n• \"Enfant\" (0-12 ans)\n• \"Adolescent\" (13-17 ans)\n• \"Adulte\" (18-64 ans)\n• \"Senior\" (65 ans et plus)\nExemples :\n• Entrée : 10 -> Sortie : Enfant\n• Entrée : 15 -> Sortie : Adolescent\n• Entrée : 30 -> Sortie : Adulte\n• Entrée : 70 -> Sortie : Senior"
  },
  {
   "title": "Mention d'Examen",
   "text": "Écrire un algorithme qui demande la note d'un étudiant (sur 20) et affiche la mention correspondante :\n• \"Échec\" (< 10)\n• \"Passable\" (10-12)\n• \"Assez Bien\" (13-14)\n• \"Bien\" (15-16)\n• \"Très Bien\" (17-20)\nExemples :\n• Entrée : 8 -> Sortie : Échec\n• Entrée : 11 -> Sortie : Passable\n• Entrée : 14 -> Sortie : Assez Bien\n• Entrée : 16 -> Sortie : Bien\n• Entrée : 18 -> Sortie : Très Bien"
  },
  {
   "title": "Calcul de Remise",
   "text": "Écrire un algorithme qui demande le montant d'un achat et calcule le prix final après remise :\n• Aucune remise si montant < 100€\n• 5% de remise si 100€ <= montant < 500€\n• 10% de remise si montant >= 500€\nExemples :\n• Entrée : 50 -> Sortie : Prix final : 50.0€\n• Entrée : 200 -> Sortie : Prix final : 190.0€\n• Entrée : 600 -> Sortie : Prix final : 540.0€",
   "solution": {
    "lang": "algo",
    "code": "Lire(montant)\nSi montant < 100 Alors\n   prix ← montant\nSinonSi montant < 500 Alors\n   prix ← montant * 0.95\nSinon\n   prix ← montant * 0.90\nFinSi\nÉcrire(\"Prix final : \", prix, \"€\")",
    "explain": "Les tests se font dans l’ordre croissant : arrivé au SinonSi, on sait déjà que montant ≥ 100. Vérification : 200 → 190 et 600 → 540."
   }
  },
  {
   "title": "Jour de la Semaine",
   "text": "Écrire un algorithme qui demande un nombre entre 1 et 7 et affiche le jour de la semaine correspondant (1 pour Lundi, 2 pour Mardi, etc.). Si le nombre est invalide, afficher \"Nombre invalide\".\nExemples :\n• Entrée : 1 -> Sortie : Lundi\n• Entrée : 5 -> Sortie : Vendredi\n• Entrée : 8 -> Sortie : Nombre invalide"
  },
  {
   "title": "Type de Caractère",
   "text": "Écrire un algorithme qui demande un caractère et indique s'il s'agit d'une voyelle, d'une consonne ou d'un autre caractère.\nExemples :\n• Entrée : a -> Sortie : Voyelle\n• Entrée : B -> Sortie : Consonne\n• Entrée : 5 -> Sortie : Autre caractère"
  },
  {
   "title": "Saison de l'Année",
   "text": "Écrire un algorithme qui demande le numéro d'un mois (1 à 12) et affiche la saison correspondante (simplifié) :\n• Hiver (12, 1, 2)\n• Printemps (3, 4, 5)\n• Été (6, 7, 8)\n• Automne (9, 10, 11)\nExemples :\n• Entrée : 1 -> Sortie : Hiver\n• Entrée : 4 -> Sortie : Printemps\n• Entrée : 7 -> Sortie : Été\n• Entrée : 10 -> Sortie : Automne"
  },
  {
   "title": "Type de Triangle",
   "text": "Écrire un algorithme qui demande les longueurs des trois côtés d'un triangle (a, b, c) et détermine son type :\n• Équilatéral (a=b=c)\n• Isocèle (deux côtés égaux)\n• Scalène (aucun côté égal)\nExemples :\n• Entrée : 5, 5, 5 -> Sortie : Équilatéral\n• Entrée : 5, 5, 7 -> Sortie : Isocèle\n• Entrée : 3, 4, 5 -> Sortie : Scalène"
  },
  {
   "title": "Calculatrice Simple",
   "text": "Écrire un algorithme qui demande deux nombres et une opération (+, -, *, /). Il affiche le résultat de l'opération. Gérer la division par zéro.\nExemples :\n• Entrée : 10, 5, + -> Sortie : Résultat : 15\n• Entrée : 10, 2, / -> Sortie : Résultat : 5\n• Entrée : 10, 0, / -> Sortie : Erreur : Division par zéro impossible"
  },
  {
   "title": "Vérification de l'Année Bissextile",
   "text": "Écrire un algorithme qui demande une année et indique si c'est une année bissextile. Une année est bissextile si :\n• Elle est divisible par 4, SAUF si elle est divisible par 100 MAIS pas par 400.\nExemples :\n• Entrée : 2000 -> Sortie : Année bissextile\n• Entrée : 1900 -> Sortie : Année non bissextile\n• Entrée : 2024 -> Sortie : Année bissextile\n• Entrée : 2023 -> Sortie : Année non bissextile",
   "solution": {
    "lang": "algo",
    "code": "Lire(annee)\nSi (annee MOD 4 = 0 ET annee MOD 100 <> 0) OU annee MOD 400 = 0 Alors\n   Écrire(\"Année bissextile\")\nSinon\n   Écrire(\"Année non bissextile\")\nFinSi",
    "explain": "2000 et 2024 sont bissextiles ; 1900 ne l’est pas (divisible par 100 mais pas par 400)."
   }
  },
  {
   "title": "Accès Sécurisé",
   "text": "Écrire un algorithme qui demande un nom d'utilisateur et un mot de passe. Si le nom d'utilisateur est \"admin\" ET le mot de passe est \"1234\", afficher \"Accès administrateur\". Sinon, si le nom d'utilisateur est \"user\" ET le mot de passe est \"azerty\", afficher \"Accès utilisateur\". Dans tous les autres cas, afficher \"Accès refusé\".\nExemples :\n• Entrée : admin, 1234 -> Sortie : Accès administrateur\n• Entrée : user, azerty -> Sortie : Accès utilisateur\n• Entrée : admin, azerty -> Sortie : Accès refusé"
  },
  {
   "title": "Validité d'une Date",
   "text": "Écrire un algorithme qui demande le jour, le mois et l'année, et vérifie si la date est valide. On ne tiendra pas compte des années bissextiles pour simplifier.\nExemples :\n• Entrée : 15, 3, 2023 -> Sortie : Date valide\n• Entrée : 31, 2, 2023 -> Sortie : Date invalide\n• Entrée : 32, 1, 2023 -> Sortie : Date invalide"
  },
  {
   "title": "Tarif Cinéma",
   "text": "Un cinéma propose des tarifs différents :\n• Moins de 12 ans : 5€\n• Entre 12 et 18 ans : 8€\n• Plus de 18 ans : 10€\n• Si l'utilisateur est étudiant (oui/non), il bénéficie d'une réduction de 2€ sur le tarif normal (sauf pour les moins de 12 ans). Écrire un algorithme qui demande l'âge et si l'utilisateur est étudiant, puis affiche le prix du billet.\nExemples :\n• Entrée : 10, non -> Sortie : Prix du billet : 5€\n• Entrée : 15, non -> Sortie : Prix du billet : 8€\n• Entrée : 15, oui -> Sortie : Prix du billet : 6€\n• Entrée : 20, non -> Sortie : Prix du billet : 10€\n• Entrée : 20, oui -> Sortie : Prix du billet : 8€",
   "solution": {
    "lang": "algo",
    "code": "Lire(age)\nLire(etudiant)\nSi age < 12 Alors\n   prix ← 5\nSinon\n   Si age <= 18 Alors\n      prix ← 8\n   Sinon\n      prix ← 10\n   FinSi\n   Si etudiant = \"oui\" Alors\n      prix ← prix - 2\n   FinSi\nFinSi\nÉcrire(\"Prix du billet : \", prix, \"€\")",
    "explain": "La réduction étudiant est dans la branche « 12 ans et plus » : les moins de 12 ans paient toujours 5 €. Vérification : 15 ans étudiant → 6 €, 20 ans étudiant → 8 €."
   }
  },
  {
   "title": "Éligibilité au Prêt",
   "text": "Une banque accorde un prêt si le demandeur a un revenu mensuel supérieur à 2000€ ET un score de crédit supérieur à 700. Si le revenu est supérieur à 3000€, le score de crédit minimum requis est de 600. Dans tous les autres cas, le prêt est refusé.\nExemples :\n• Entrée : 2500, 750 -> Sortie : Prêt accordé\n• Entrée : 3500, 650 -> Sortie : Prêt accordé\n• Entrée : 2500, 650 -> Sortie : Prêt refusé\n• Entrée : 1500, 800 -> Sortie : Prêt refusé",
   "solution": {
    "lang": "algo",
    "code": "Lire(revenu)\nLire(score)\nSi (revenu > 3000 ET score >= 600) OU (revenu > 2000 ET score > 700) Alors\n   Écrire(\"Prêt accordé\")\nSinon\n   Écrire(\"Prêt refusé\")\nFinSi",
    "explain": "Deux façons d’obtenir le prêt, reliées par OU. Vérification avec les 4 exemples : 2500/750 accordé, 3500/650 accordé, 2500/650 refusé, 1500/800 refusé."
   }
  },
  {
   "title": "Commande en Ligne",
   "text": "Un site de vente en ligne propose la livraison gratuite si le montant de la commande dépasse 50€. Si le client est un membre premium, la livraison est toujours gratuite, quel que soit le montant. Demander le montant de la commande et si le client est premium (oui/non), puis afficher si la livraison est gratuite ou payante.\nExemples :\n• Entrée : 30, non -> Sortie : Livraison payante\n• Entrée : 60, non -> Sortie : Livraison gratuite\n• Entrée : 30, oui -> Sortie : Livraison gratuite\n• Entrée : 60, oui -> Sortie : Livraison gratuite"
  },
  {
   "title": "Classification de Température",
   "text": "Écrire un algorithme qui demande une température et indique si elle est : Très froide (< 0°C)\n• Froide (0-10°C)\n• Tempérée (11-20°C)\n• Chaude (21-30°C)\n• Très chaude (> 30°C)\nExemples :\n• Entrée : -5 -> Sortie : Très froide\n• Entrée : 5 -> Sortie : Froide\n• Entrée : 15 -> Sortie : Tempérée\n• Entrée : 25 -> Sortie : Chaude\n• Entrée : 35 -> Sortie : Très chaude"
  },
  {
   "title": "Vérification de l'Heure",
   "text": "Écrire un algorithme qui demande l'heure (heures et minutes) et vérifie si elle est valide (heures entre 0 et 23, minutes entre 0 et 59). Si l'heure est valide, indiquer si c'est le matin (avant 12h), l'après-midi (12h-17h) ou le soir (après 17h).\nExemples :\n• Entrée : 10, 30 -> Sortie : Heure valide, Matin\n• Entrée : 14, 45 -> Sortie : Heure valide, Après-midi\n• Entrée : 20, 15 -> Sortie : Heure valide, Soir\n• Entrée : 25, 0 -> Sortie : Heure invalide"
  },
  {
   "title": "Calcul de Frais de Port",
   "text": "Calculer les frais de port en fonction du poids du colis et de la destination :\n• Destination A : moins de 1 kg → 5 € ; de 1 kg à 5 kg → 10 € ; plus de 5 kg → 15 €\n• Destination B : moins de 1 kg → 7 € ; de 1 kg à 5 kg → 12 € ; plus de 5 kg → 20 €\nExemples :\n• Entrée : 0.5, A -> Sortie : Frais de port : 5€\n• Entrée : 3, A -> Sortie : Frais de port : 10€\n• Entrée : 0.5, B -> Sortie : Frais de port : 7€\n• Entrée : 3, B -> Sortie : Frais de port : 12€"
  },
  {
   "title": "Vérification de la Parité et du Signe",
   "text": "Écrire un algorithme qui demande un nombre entier et indique s'il est pair ou impair, et s'il est positif, négatif ou nul.\nExemples :\n• Entrée : 4 -> Sortie : Pair et Positif\n• Entrée : -3 -> Sortie : Impair et Négatif\n• Entrée : 0 -> Sortie : Pair et Nul"
  },
  {
   "title": "Système de Notation",
   "text": "Écrire un algorithme qui demande une note (0-20) et un coefficient (1-3). Si la note est valide, calculer la note pondérée et afficher la mention :\n• Échec (< 10)\n• Passable (10-12)\n• Bien (13-15)\n• Très Bien (> 15)\nSi la note ou le coefficient est invalide, afficher un message d’erreur.\nExemples :\n• Entrée : 12, 2 -> Sortie : Note pondérée : 24, Mention : Passable\n• Entrée : 18, 3 -> Sortie : Note pondérée : 54, Mention : Très Bien\n• Entrée : 22, 1 -> Sortie : Note invalide"
  },
  {
   "title": "Menu de Boissons",
   "text": "Écrire un algorithme qui affiche un menu de boissons (1: Café, 2: Thé, 3: Jus d'orange) et demande à l'utilisateur de faire un choix. Afficher la boisson choisie. Si le choix est invalide, afficher \"Choix invalide\".\nExemples :\n• Entrée : 1 -> Sortie : Vous avez choisi : Café\n• Entrée : 3 -> Sortie : Vous avez choisi : Jus d'orange\n• Entrée : 4 -> Sortie : Choix invalide"
  },
  {
   "title": "Opération Mathématique",
   "text": "Écrire un algorithme qui demande deux nombres et une opération (+, -, *, /). Utiliser une structure de choix pour effectuer l'opération et afficher le résultat. Gérer la division par zéro et les opérations invalides.\nExemples :\n• Entrée : 10, 5, + -> Sortie : Résultat : 15\n• Entrée : 10, 0, / -> Sortie : Erreur : Division par zéro impossible\n• Entrée : 10, 5, % -> Sortie : Opération invalide"
  },
  {
   "title": "Jours de la Semaine (avec Selon)",
   "text": "Réécrire l'exercice 15 (Jour de la Semaine) en utilisant une structure de choix Selon .\nExemples :\n• Entrée : 1 -> Sortie : Lundi\n• Entrée : 5 -> Sortie : Vendredi\n• Entrée : 8 -> Sortie : Nombre invalide",
   "solution": {
    "lang": "algo",
    "code": "Lire(n)\nSelon n Faire\n   1 : Écrire(\"Lundi\")\n   2 : Écrire(\"Mardi\")\n   3 : Écrire(\"Mercredi\")\n   4 : Écrire(\"Jeudi\")\n   5 : Écrire(\"Vendredi\")\n   6 : Écrire(\"Samedi\")\n   7 : Écrire(\"Dimanche\")\n   Sinon : Écrire(\"Nombre invalide\")\nFinSelon",
    "explain": "Selon remplace une longue suite de SinonSi quand on compare une même variable à des valeurs fixes."
   }
  },
  {
   "title": "Catégorie de Produit",
   "text": "Écrire un algorithme qui demande un code produit (101: Électronique, 202: Vêtements, 303: Alimentaire, 404: Livres) et affiche la catégorie correspondante. Gérer les codes invalides.\nExemples :\n• Entrée : 101 -> Sortie : Catégorie : Électronique\n• Entrée : 303 -> Sortie : Catégorie : Alimentaire\n• Entrée : 500 -> Sortie : Code produit invalide"
  },
  {
   "title": "Couleurs Primaires",
   "text": "Écrire un algorithme qui demande une couleur (rouge, vert, bleu, jaune) et indique si c'est une couleur primaire (rouge, vert, bleu). Utiliser une structure de choix.\nExemples :\n• Entrée : rouge -> Sortie : C'est une couleur primaire\n• Entrée : jaune -> Sortie : Ce n'est pas une couleur primaire"
  },
  {
   "title": "État Civil",
   "text": "Écrire un algorithme qui demande une lettre (C: Célibataire, M: Marié(e), D: Divorcé(e), V: Veuf(ve)) et affiche l'état civil correspondant. Gérer les entrées invalides.\nExemples :\n• Entrée : C -> Sortie : Célibataire\n• Entrée : V -> Sortie : Veuf(ve)\n• Entrée : X -> Sortie : Entrée invalide"
  },
  {
   "title": "Type de Véhicule",
   "text": "Écrire un algorithme qui demande un nombre de roues (2, 3, 4, 6) et affiche le type de véhicule :\n• 2 roues : Moto\n• 3 roues : Tricycle\n• 4 roues : Voiture\n• 6 roues : Camion\n• Autre : Type inconnu\nExemples :\n• Entrée : 2 -> Sortie : Moto\n• Entrée : 4 -> Sortie : Voiture\n• Entrée : 5 -> Sortie : Type inconnu"
  },
  {
   "title": "Système de Points",
   "text": "Un jeu attribue des points en fonction d'une action :\n• Action 1 : 10 points Action 2 : 20 points\n• Action 3 : 50 points\n• Autre action : 0 points Écrire un algorithme qui demande le numéro de l'action et affiche les points gagnés.\nExemples :\n• Entrée : 1 -> Sortie : Points gagnés : 10\n• Entrée : 3 -> Sortie : Points gagnés : 50\n• Entrée : 5 -> Sortie : Points gagnés : 0"
  },
  {
   "title": "Conversion de Monnaie Simplifiée",
   "text": "Écrire un algorithme qui demande un montant en euros et une devise cible (U: USD, L: Livre Sterling, Y: Yen). Convertir le montant et afficher le résultat. Utiliser des taux de conversion simplifiés :\n• 1 EUR = 1.1 USD\n• 1 EUR = 0.85 GBP\n• 1 EUR = 130 JPY\nExemples :\n• Entrée : 100, U -> Sortie : 110.0 USD\n• Entrée : 50, L -> Sortie : 42.5 GBP\n• Entrée : 20, X -> Sortie : Devise cible invalide"
  },
  {
   "title": "Niveau de Priorité",
   "text": "Écrire un algorithme qui demande un niveau de priorité (1: Haute, 2: Moyenne, 3: Basse) et affiche une description de l'action à prendre :\n• 1 : \"Action immédiate requise\"\n• 2 : \"Action à planifier\"\n• 3 : \"Action facultative\"\n• Autre : \"Niveau de priorité inconnu\"\nExemples :\n• Entrée : 1 -> Sortie : Action immédiate requise\n• Entrée : 3 -> Sortie : Action facultative\n• Entrée : 4 -> Sortie : Niveau de priorité inconnu"
  }
 ]
};
export const fonctions = {
 "category": "exercices",
 "type": "serie",
 "chapter": "ch7",
 "level": "intermediaire",
 "minutes": 300,
 "title": "Fonctions et procédures — 20 exercices (algorithme et Python)",
 "description": "Carré, parité, conversions, PGCD et PPCM, nombres premiers, factorielle, chiffres d’un nombre, losange, nombres parfaits, conversion du temps.",
 "note": "Pour chaque exercice, écrivez d’abord l’algorithme, puis la version Python. Les corrections Python proposées par DEVHUB ont toutes été exécutées : l’affichage obtenu est indiqué sous chaque code.",
 "file": {
  "url": "/docs/m102/exercices-fonctions-procedures.docx",
  "format": "Word"
 },
 "items": [
  {
   "title": "Calcul du Carré",
   "text": "Écrire une fonction carre(n) qui prend un nombre en paramètre et retourne son carré.\nExemple d’utilisation :\ncarre(5) → 25\ncarre(7) → 49\nQuestions :\n1. Écrire l’algorithme de la fonction carre\n2. Implémenter la fonction en Python\n3. Écrire un programme principal qui teste la fonction avec les valeurs 5, 7 et 10",
   "solution": {
    "lang": "python",
    "code": "def carre(n):\n    return n * n\n\nfor v in (5, 7, 10):\n    print(f\"carre({v}) =\", carre(v))",
    "explain": "Affichage obtenu en exécutant ce code :\ncarre(5) = 25\ncarre(7) = 49\ncarre(10) = 100"
   }
  },
  {
   "title": "Affichage d’un Message Répété",
   "text": "Écrire une procédure afficher_message(message, n) qui affiche un message donné n fois.\nExemple d’utilisation :\nafficher_message(\"Bonjour\", 3)\nAffiche :\nBonjour\nBonjour\nBonjour\nQuestions :\n1. Écrire l’algorithme de la procédure afficher_message\n2. Implémenter la procédure en Python\n3. Tester avec différents messages et nombres de répétitions",
   "solution": {
    "lang": "python",
    "code": "def afficher_message(message, n):\n    for _ in range(n):\n        print(message)\n\nafficher_message(\"Bonjour\", 3)",
    "explain": "Affichage obtenu en exécutant ce code :\nBonjour\nBonjour\nBonjour"
   }
  },
  {
   "title": "Test de Parité",
   "text": "Écrire une fonction est_pair(n) qui retourne Vrai si le nombre est pair, Faux sinon.\nExemple d’utilisation :\nest_pair(8) → Vrai\nest_pair(7) → Faux\nQuestions :\n1. Écrire l’algorithme de la fonction est_pair\n2. Implémenter la fonction en Python\n3. Créer une procédure tester_parite(n) qui affiche si un nombre est pair ou impair",
   "solution": {
    "lang": "python",
    "code": "def est_pair(n):\n    return n % 2 == 0\n\ndef tester_parite(n):\n    if est_pair(n):\n        print(n, \"est pair\")\n    else:\n        print(n, \"est impair\")\n\ntester_parite(8)\ntester_parite(7)",
    "explain": "Affichage obtenu en exécutant ce code :\n8 est pair\n7 est impair"
   }
  },
  {
   "title": "Calcul du Périmètre d’un Rectangle",
   "text": "Écrire une fonction perimetre_rectangle(longueur, largeur) qui calcule et retourne le périmètre d’un rectangle.\nFormule : Périmètre = 2 × (longueur + largeur)\nExemple d’utilisation :\nperimetre_rectangle(5, 3) → 16\nperimetre_rectangle(10, 4) → 28\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python\n3. Créer également une fonction aire_rectangle(longueur, largeur) pour calculer l’aire",
   "solution": {
    "lang": "python",
    "code": "def perimetre_rectangle(longueur, largeur):\n    return 2 * (longueur + largeur)\n\ndef aire_rectangle(longueur, largeur):\n    return longueur * largeur\n\nprint(perimetre_rectangle(5, 3), perimetre_rectangle(10, 4))\nprint(aire_rectangle(5, 3))",
    "explain": "Affichage obtenu en exécutant ce code :\n16 28\n15"
   }
  },
  {
   "title": "Conversion Celsius vers Fahrenheit",
   "text": "Écrire une fonction celsius_vers_fahrenheit(celsius) qui convertit une température de Celsius en Fahrenheit.\nFormule : F = (C × 9/5) + 32\nExemple d’utilisation :\ncelsius_vers_fahrenheit(0) → 32.0\ncelsius_vers_fahrenheit(100) → 212.0\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python\n3. Créer la fonction inverse fahrenheit_vers_celsius(fahrenheit)",
   "solution": {
    "lang": "python",
    "code": "def celsius_vers_fahrenheit(celsius):\n    return celsius * 9 / 5 + 32\n\ndef fahrenheit_vers_celsius(fahrenheit):\n    return (fahrenheit - 32) * 5 / 9\n\nprint(celsius_vers_fahrenheit(0), celsius_vers_fahrenheit(100))\nprint(fahrenheit_vers_celsius(212))",
    "explain": "Affichage obtenu en exécutant ce code :\n32.0 212.0\n100.0"
   }
  },
  {
   "title": "Calcul de la Puissance",
   "text": "Écrire une fonction puissance(base, exposant) qui calcule base^exposant sans utiliser l’opérateur de puissance.\nExemple d’utilisation :\npuissance(2, 3) → 8\npuissance(5, 2) → 25\nQuestions :\n1. Écrire l’algorithme utilisant une boucle\n2. Implémenter en Python\n3. Tester avec différentes valeurs",
   "solution": {
    "lang": "python",
    "code": "def puissance(base, exposant):\n    resultat = 1\n    for _ in range(exposant):\n        resultat *= base\n    return resultat\n\nprint(puissance(2, 3), puissance(5, 2), puissance(7, 0))",
    "explain": "resultat commence à 1 : la puissance 0 donne bien 1, et chaque tour multiplie par base.\n\nAffichage obtenu en exécutant ce code :\n8 25 1"
   }
  },
  {
   "title": "Affichage d’un Triangle d’Étoiles",
   "text": "Écrire une procédure afficher_triangle(hauteur) qui affiche un triangle d’étoiles de hauteur donnée.\nExemple d’utilisation :\nafficher_triangle(4)\nAffiche :\n```text\n*\n**\n***\n****\n```\nQuestions :\n1. Écrire l’algorithme de la procédure\n2. Implémenter en Python\n3. Créer une variante afficher_triangle_inverse(hauteur) qui affiche le triangle inversé",
   "solution": {
    "lang": "python",
    "code": "def afficher_triangle(hauteur):\n    for i in range(1, hauteur + 1):\n        print(\"*\" * i)\n\ndef afficher_triangle_inverse(hauteur):\n    for i in range(hauteur, 0, -1):\n        print(\"*\" * i)\n\nafficher_triangle(4)\nafficher_triangle_inverse(4)",
    "explain": "Affichage obtenu en exécutant ce code :\n*\n**\n***\n****\n****\n***\n**\n*"
   }
  },
  {
   "title": "Test de Divisibilité",
   "text": "Écrire une fonction est_divisible(dividende, diviseur) qui retourne Vrai si le dividende est divisible par le diviseur, Faux sinon.\nExemple d’utilisation :\nest_divisible(15, 3) → Vrai\nest_divisible(17, 5) → Faux\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python\n3. Utiliser cette fonction pour créer est_multiple_de_3(n)",
   "solution": {
    "lang": "python",
    "code": "def est_divisible(dividende, diviseur):\n    return dividende % diviseur == 0\n\ndef est_multiple_de_3(n):\n    return est_divisible(n, 3)\n\nprint(est_divisible(15, 3), est_divisible(17, 5), est_multiple_de_3(21))",
    "explain": "Affichage obtenu en exécutant ce code :\nTrue False True"
   }
  },
  {
   "title": "Calcul du PGCD (Plus Grand Commun Diviseur)",
   "text": "Écrire une fonction pgcd(a, b) qui calcule le PGCD de deux nombres en utilisant l’algorithme d’Euclide.\nAlgorithme d’Euclide : Tant que b ≠ 0, remplacer (a, b) par (b, a mod b)\nExemple d’utilisation :\npgcd(48, 18) → 6\npgcd(100, 35) → 5\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python\n3. Créer une fonction ppcm(a, b) qui calcule le PPCM en utilisant la formule : PPCM = (a × b) / PGCD(a, b)",
   "solution": {
    "lang": "python",
    "code": "def pgcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\ndef ppcm(a, b):\n    return a * b // pgcd(a, b)\n\nprint(pgcd(48, 18), pgcd(100, 35), ppcm(4, 6))",
    "explain": "À chaque tour, (a, b) devient (b, a mod b) ; quand b vaut 0, a est le PGCD. Le PPCM utilise // pour rester un entier.\n\nAffichage obtenu en exécutant ce code :\n6 5 12"
   }
  },
  {
   "title": "Affichage d’un Carré de Symboles",
   "text": "Écrire une procédure afficher_carre(taille, symbole) qui affiche un carré plein du symbole donné.\nExemple d’utilisation :\nafficher_carre(3, \"#\")\nAffiche :\n```text\n###\n###\n###\n```\nQuestions :\n1. Écrire l’algorithme de la procédure\n2. Implémenter en Python\n3. Créer une variante afficher_carre_creux(taille, symbole) qui affiche uniquement le contour",
   "solution": {
    "lang": "python",
    "code": "def afficher_carre(taille, symbole):\n    for _ in range(taille):\n        print(symbole * taille)\n\ndef afficher_carre_creux(taille, symbole):\n    for i in range(taille):\n        if i == 0 or i == taille - 1:\n            print(symbole * taille)\n        else:\n            print(symbole + \" \" * (taille - 2) + symbole)\n\nafficher_carre(3, \"#\")\nafficher_carre_creux(4, \"#\")",
    "explain": "Affichage obtenu en exécutant ce code :\n###\n###\n###\n####\n#  #\n#  #\n####"
   }
  },
  {
   "title": "Test de Nombre Premier",
   "text": "Écrire une fonction est_premier(n) qui retourne Vrai si le nombre est premier, Faux sinon.\nRappel : Un nombre premier est divisible uniquement par 1 et lui-même.\nExemple d’utilisation :\nest_premier(7) → Vrai\nest_premier(12) → Faux\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python\n3. Créer une procédure afficher_premiers(debut, fin) qui affiche tous les nombres premiers entre debut et fin",
   "solution": {
    "lang": "python",
    "code": "def est_premier(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\ndef afficher_premiers(debut, fin):\n    for n in range(debut, fin + 1):\n        if est_premier(n):\n            print(n, end=\" \")\n    print()\n\nprint(est_premier(7), est_premier(12))\nafficher_premiers(1, 30)",
    "explain": "On teste les diviseurs jusqu’à √n seulement (d * d <= n) : si n avait un diviseur plus grand, il en aurait aussi un plus petit.\n\nAffichage obtenu en exécutant ce code :\nTrue False\n2 3 5 7 11 13 17 19 23 29"
   }
  },
  {
   "title": "Calcul de la Factorielle",
   "text": "Écrire une fonction factorielle(n) qui calcule n! (factorielle de n).\nRappel : n! = n × (n-1) × (n-2) × … × 2 × 1\nExemple d’utilisation :\nfactorielle(5) → 120\nfactorielle(6) → 720\nQuestions :\n1. Écrire l’algorithme itératif de la fonction\n2. Implémenter en Python\n3. Utiliser cette fonction pour calculer le coefficient binomial C(n, k) = n! / (k! × (n-k)!)",
   "solution": {
    "lang": "python",
    "code": "def factorielle(n):\n    f = 1\n    for i in range(2, n + 1):\n        f *= i\n    return f\n\ndef coefficient_binomial(n, k):\n    return factorielle(n) // (factorielle(k) * factorielle(n - k))\n\nprint(factorielle(5), factorielle(6), coefficient_binomial(5, 2))",
    "explain": "Affichage obtenu en exécutant ce code :\n120 720 10"
   }
  },
  {
   "title": "Inversion d’un Nombre",
   "text": "Écrire une fonction inverser_nombre(n) qui retourne le nombre avec ses chiffres inversés.\nExemple d’utilisation :\ninverser_nombre(1234) → 4321\ninverser_nombre(506) → 605\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python\n3. Créer une fonction est_palindrome(n) qui teste si un nombre est un palindrome",
   "solution": {
    "lang": "python",
    "code": "def inverser_nombre(n):\n    inverse = 0\n    while n > 0:\n        inverse = inverse * 10 + n % 10\n        n //= 10\n    return inverse\n\ndef est_palindrome(n):\n    return n == inverser_nombre(n)\n\nprint(inverser_nombre(1234), inverser_nombre(506), est_palindrome(121))",
    "explain": "Affichage obtenu en exécutant ce code :\n4321 605 True"
   }
  },
  {
   "title": "Somme des Chiffres",
   "text": "Écrire une fonction somme_chiffres(n) qui calcule la somme des chiffres d’un nombre.\nExemple d’utilisation :\nsomme_chiffres(1234) → 10\nsomme_chiffres(999) → 27\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python\n3. Créer une fonction racine_numerique(n) qui calcule la racine numérique (somme répétée jusqu’à obtenir un chiffre)",
   "solution": {
    "lang": "python",
    "code": "def somme_chiffres(n):\n    s = 0\n    while n > 0:\n        s += n % 10\n        n //= 10\n    return s\n\ndef racine_numerique(n):\n    while n >= 10:\n        n = somme_chiffres(n)\n    return n\n\nprint(somme_chiffres(1234), somme_chiffres(999), racine_numerique(9875))",
    "explain": "Affichage obtenu en exécutant ce code :\n10 27 2"
   }
  },
  {
   "title": "Calcul du Nombre de Jours dans un Mois",
   "text": "Écrire une fonction jours_dans_mois(mois, annee) qui retourne le nombre de jours dans un mois donné, en tenant compte des années bissextiles.\nRappel : Une année est bissextile si elle est divisible par 4, sauf les années séculaires qui doivent être divisibles par 400.\nExemple d’utilisation :\njours_dans_mois(2, 2024) → 29\njours_dans_mois(2, 2023) → 28\njours_dans_mois(4, 2024) → 30\nQuestions :\n1. Écrire d’abord une fonction est_bissextile(annee)\n2. Écrire l’algorithme de jours_dans_mois\n3. Implémenter en Python",
   "solution": {
    "lang": "python",
    "code": "def est_bissextile(annee):\n    return (annee % 4 == 0 and annee % 100 != 0) or annee % 400 == 0\n\ndef jours_dans_mois(mois, annee):\n    if mois == 2:\n        return 29 if est_bissextile(annee) else 28\n    if mois in (4, 6, 9, 11):\n        return 30\n    return 31\n\nprint(jours_dans_mois(2, 2024), jours_dans_mois(2, 2023), jours_dans_mois(4, 2024))",
    "explain": "Affichage obtenu en exécutant ce code :\n29 28 30"
   }
  },
  {
   "title": "Calcul de la Distance entre Deux Points",
   "text": "Énoncé : Écrire une fonction distance(x1, y1, x2, y2) qui calcule la distance euclidienne entre deux points du plan.\nFormule : distance = √((x2-x1)² + (y2-y1)²)\nExemple d’utilisation :\ndistance(0, 0, 3, 4) → 5.0\ndistance(1, 1, 4, 5) → 5.0\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python (utiliser math.sqrt)\n3. Créer une fonction point_plus_proche(x, y, x1, y1, x2, y2) qui détermine quel point (parmi deux) est le plus proche",
   "solution": {
    "lang": "python",
    "code": "import math\n\ndef distance(x1, y1, x2, y2):\n    return math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)\n\ndef point_plus_proche(x, y, x1, y1, x2, y2):\n    if distance(x, y, x1, y1) <= distance(x, y, x2, y2):\n        return (x1, y1)\n    return (x2, y2)\n\nprint(distance(0, 0, 3, 4), distance(1, 1, 4, 5))\nprint(point_plus_proche(0, 0, 1, 1, 5, 5))",
    "explain": "Affichage obtenu en exécutant ce code :\n5.0 5.0\n(1, 1)"
   }
  },
  {
   "title": "Affichage d’un Losange",
   "text": "Écrire une procédure afficher_losange(n) qui affiche un losange d’étoiles de taille n.\nExemple d’utilisation :\nafficher_losange(3)\nAffiche :\n```text\n  *\n ***\n*****\n ***\n  *\n```\nQuestions :\n1. Écrire l’algorithme de la procédure\n2. Implémenter en Python\n3. Décomposer en deux procédures : afficher_triangle_croissant et afficher_triangle_decroissant",
   "solution": {
    "lang": "python",
    "code": "def afficher_triangle_croissant(n):\n    for i in range(1, n + 1):\n        print(\" \" * (n - i) + \"*\" * (2 * i - 1))\n\ndef afficher_triangle_decroissant(n):\n    for i in range(n - 1, 0, -1):\n        print(\" \" * (n - i) + \"*\" * (2 * i - 1))\n\ndef afficher_losange(n):\n    afficher_triangle_croissant(n)\n    afficher_triangle_decroissant(n)\n\nafficher_losange(3)",
    "explain": "Ligne i : n − i espaces puis 2i − 1 étoiles. Le triangle décroissant reprend les mêmes lignes en sens inverse, sans répéter la ligne du milieu.\n\nAffichage obtenu en exécutant ce code :\n  *\n ***\n*****\n ***\n  *"
   }
  },
  {
   "title": "Calcul du Nombre de Chiffres",
   "text": "Écrire une fonction nombre_chiffres(n) qui retourne le nombre de chiffres d’un nombre entier.\nExemple d’utilisation :\nnombre_chiffres(1234) → 4\nnombre_chiffres(50) → 2\nnombre_chiffres(7) → 1\nQuestions :\n1. Écrire l’algorithme de la fonction\n2. Implémenter en Python\n3. Créer une fonction comparer_tailles(n1, n2) qui compare le nombre de chiffres de deux nombres",
   "solution": {
    "lang": "python",
    "code": "def nombre_chiffres(n):\n    n = abs(n)\n    nb = 1\n    while n >= 10:\n        n //= 10\n        nb += 1\n    return nb\n\ndef comparer_tailles(n1, n2):\n    a, b = nombre_chiffres(n1), nombre_chiffres(n2)\n    if a > b:\n        return f\"{n1} a plus de chiffres que {n2}\"\n    if a < b:\n        return f\"{n2} a plus de chiffres que {n1}\"\n    return \"Même nombre de chiffres\"\n\nprint(nombre_chiffres(1234), nombre_chiffres(50), nombre_chiffres(7))\nprint(comparer_tailles(1234, 50))",
    "explain": "Affichage obtenu en exécutant ce code :\n4 2 1\n1234 a plus de chiffres que 50"
   }
  },
  {
   "title": "Test de Nombre Parfait",
   "text": "Écrire une fonction est_parfait(n) qui teste si un nombre est parfait.\nRappel : Un nombre parfait est égal à la somme de ses diviseurs propres (diviseurs strictement inférieurs au nombre).\nExemple : 6 est parfait car 6 = 1 + 2 + 3\nExemple d’utilisation :\nest_parfait(6) → Vrai\nest_parfait(28) → Vrai\nest_parfait(12) → Faux\nQuestions :\n1. Écrire d’abord une fonction somme_diviseurs(n) qui calcule la somme des diviseurs propres\n2. Écrire l’algorithme de est_parfait\n3. Implémenter en Python",
   "solution": {
    "lang": "python",
    "code": "def somme_diviseurs(n):\n    s = 0\n    for d in range(1, n // 2 + 1):\n        if n % d == 0:\n            s += d\n    return s\n\ndef est_parfait(n):\n    return n > 1 and somme_diviseurs(n) == n\n\nprint(est_parfait(6), est_parfait(28), est_parfait(12))",
    "explain": "Affichage obtenu en exécutant ce code :\nTrue True False"
   }
  },
  {
   "title": "Conversion Secondes vers Heures:Minutes:Secondes",
   "text": "Écrire une procédure convertir_temps(secondes) qui affiche un nombre de secondes au format HH:MM:SS.\nExemple d’utilisation :\nconvertir_temps(3661)\nAffiche : 01:01:01\nconvertir_temps(7384)\nAffiche : 02:03:04\nQuestions :\n1. Écrire l’algorithme de la procédure\n2. Implémenter en Python\n3. Créer une fonction temps_vers_secondes(heures, minutes, secondes) qui fait la conversion inverse",
   "solution": {
    "lang": "python",
    "code": "def convertir_temps(secondes):\n    h = secondes // 3600\n    m = secondes % 3600 // 60\n    s = secondes % 60\n    print(f\"{h:02d}:{m:02d}:{s:02d}\")\n\ndef temps_vers_secondes(heures, minutes, secondes):\n    return heures * 3600 + minutes * 60 + secondes\n\nconvertir_temps(3661)\nconvertir_temps(7384)\nprint(temps_vers_secondes(2, 3, 4))",
    "explain": "// donne la division entière et % le reste ; le format :02d ajoute un zéro devant les nombres à un chiffre.\n\nAffichage obtenu en exécutant ce code :\n01:01:01\n02:03:04\n7384"
   }
  }
 ]
};
export const portee = {
 "category": "exercices",
 "type": "serie",
 "chapter": "py5",
 "level": "intermediaire",
 "minutes": 40,
 "title": "Portée des variables en Python — 4 exercices",
 "description": "Variables globales et locales, fonctions imbriquées et nonlocal, variable inaccessible hors d’une fonction, variable de boucle.",
 "note": "Les affichages de la correction ont été obtenus en exécutant chaque code.",
 "file": {
  "url": "/docs/m102/exercices-fonctions-procedures.docx",
  "format": "Word"
 },
 "items": [
  {
   "title": "Comprendre la portée des variables",
   "text": "```python\nx = 10  # Variable globale\n\ndef fonction1():\n    y = 5  # Variable locale à fonction1\n    print(\"Dans fonction1, x =\", x)\n    print(\"Dans fonction1, y =\", y)\n\ndef fonction2():\n    x = 20  # Variable locale à fonction2\n    print(\"Dans fonction2, x =\", x)\n    print(\"Dans fonction2, y =\", y)\n\nfonction1()\nfonction2()\nprint(\"Dans le programme principal, x =\", x)\nprint(\"Dans le programme principal, y =\", y)\n```\n1. Quelles valeurs de x et y sont affichées dans fonction1 ?\n2. Et dans fonction2 ?\n3. Et dans le programme principal après les appels ?\n4. Pourquoi une erreur se produit-elle ? Comment la corriger ?",
   "solution": {
    "lang": "text",
    "code": "Dans fonction1, x = 10\nDans fonction1, y = 5\nDans fonction2, x = 20\nNameError: name 'y' is not defined",
    "explain": "1. fonction1 lit le x global (10) et son y local (5).\n2. fonction2 crée son propre x local (20), qui masque le x global ; mais y n’existe pas dans fonction2 : y était local à fonction1 et a disparu à la fin de son exécution. D’où la NameError, et le programme s’arrête là.\n3. Sans l’erreur, le programme principal afficherait x = 10 (le x global n’a jamais été modifié) et rencontrerait la même erreur pour y.\n4. Correction : définir y là où on l’utilise, ou le passer en paramètre (def fonction2(y): …), ou le déclarer au niveau global."
   }
  },
  {
   "title": "Variables imbriquées",
   "text": "```python\ndef fonction_externe():\n    x = \"externe\"\n\n    def fonction_interne():\n        x = \"interne\"  # Masque le x de la fonction externe\n        print(\"Dans interne, x =\", x)\n\n    fonction_interne()\n    print(\"Dans externe, x =\", x)\n\nfonction_externe()\n```\n1. Quelle valeur de x est affichée dans fonction_interne ?\n2. Et dans fonction_externe ?\n3. Comment faire pour que fonction_interne modifie le x de fonction_externe ? (indice : nonlocal)",
   "solution": {
    "lang": "python",
    "code": "def fonction_externe():\n    x = \"externe\"\n\n    def fonction_interne():\n        nonlocal x\n        x = \"interne\"\n        print(\"Dans interne, x =\", x)\n\n    fonction_interne()\n    print(\"Dans externe, x =\", x)\n\nfonction_externe()",
    "explain": "1. « interne » ; 2. « externe » : l’affectation dans fonction_interne crée une nouvelle variable locale.\n3. Avec nonlocal x, fonction_interne modifie la variable de la fonction englobante : les deux affichages donnent alors « interne »."
   }
  },
  {
   "title": "Erreurs de portée",
   "text": "```python\ndef calcul_somme(a, b):\n    resultat = a + b\n    return resultat\n\nsomme = calcul_somme(5, 3)\nprint(\"Somme =\", somme)\nprint(\"Résultat =\", resultat)  # Que se passe-t-il ?\n```\n1. Pourquoi le dernier print génère-t-il une erreur ?\n2. Comment afficher le résultat en dehors de la fonction ?",
   "solution": {
    "lang": "python",
    "code": "def calcul_somme(a, b):\n    resultat = a + b\n    return resultat\n\nsomme = calcul_somme(5, 3)\nprint(\"Somme =\", somme)\nprint(\"Résultat =\", somme)  # on utilise la valeur retournée",
    "explain": "resultat est locale à calcul_somme : elle n’existe plus après le return, d’où « NameError: name 'resultat' is not defined ». La bonne méthode est d’utiliser la valeur retournée (déjà rangée dans somme), plutôt que de rendre la variable globale."
   }
  },
  {
   "title": "Portée et boucles",
   "text": "```python\nfor i in range(3):\n    pass\n\nprint(\"Après la boucle, i =\", i)\n```\n1. Quelle valeur de i est affichée après la boucle ? Pourquoi ?\n2. i est-elle locale ou globale ici ?",
   "solution": {
    "lang": "text",
    "code": "Après la boucle, i = 2",
    "explain": "En Python, une boucle for ne crée pas de portée : i garde sa dernière valeur (2, car range(3) donne 0, 1, 2). Ici le code est au niveau du module, donc i est une variable globale ; dans une fonction, elle serait locale à cette fonction."
   }
  }
 ]
};
