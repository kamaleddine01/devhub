"""Génère src/data/drive.js à partir de l'inventaire du Drive (paths.tsv).
Chaque entrée de SPEC désigne un fichier ou un dossier par son chemin ; l'id Drive est résolu ici."""
import json, sys, csv
TSV = sys.argv[1]; OUT = sys.argv[2]
rows = {}
for line in open(TSV, encoding='utf-8'):
    p = line.rstrip('\n').split('\t')
    if len(p) >= 3: rows[p[0]] = {'id': p[1], 'type': p[2], 'size': (p[3] if len(p) > 3 else '')}

FMT = {'pdf': 'PDF', 'vnd.openxmlf': 'Word', 'jpeg': 'Image', 'png': 'Image', 'x-python': 'Python', 'octet-stream': 'Notebook', 'html': 'Code', 'javascript': 'Code', 'x-httpd-php': 'Code', 'zip': 'Archive ZIP', 'plain': 'Texte'}
def fmt_of(path, t):
    if path.endswith('.pptx'): return 'PowerPoint'
    if path.endswith('.docx'): return 'Word'
    if path.endswith('.ipynb'): return 'Notebook'
    return FMT.get(t, 'Fichier')

def find(path):
    if path in rows: return path
    c = [k for k in rows if k.startswith(path)]
    if len(c) == 1: return c[0]
    if c:
        m = min(c, key=len)
        if all(x == m or x.startswith(m + '/') for x in c): return m
    raise SystemExit(f'Introuvable ou ambigu : {path} -> {c[:5]}')

def link(path, folder=False):
    k = find(path); r = rows[k]
    if r['type'] == 'D':
        imgs = [x for x in rows if x.startswith(k + '/') and x.count('/') == k.count('/') + 1 and rows[x]['type'] in ('jpeg', 'png')]
        return {'url': f"https://drive.google.com/drive/folders/{r['id']}", 'format': 'Images' if imgs else 'Dossier', **({'pages': len(imgs)} if imgs else {})}
    out = {'url': f"https://drive.google.com/file/d/{r['id']}/view", 'format': fmt_of(k, r['type'])}
    if r['size'].isdigit(): out['size'] = int(r['size'])
    return out

A = 'Les bases de Algorithme/Algorithme/'; P = 'Les bases de Algorithme/Python/'
WS = 'Web statique/'; CSS = WS + 'Partie CSS/'; HTML = WS + 'Partie HTML/Les modules + cahier d\'exercices/course/'
WD = 'Web dynamique/'; JS = 'Javascript/'; BD = 'Les bases de données/'
C = lambda slug, path, title, desc, kind='pdf', ch=None, level='debutant': (slug, {'category': 'cours', 'kind': kind, 'chapter': ch, 'level': level, 'title': title, 'description': desc, 'file': path})
E = lambda slug, path, title, desc, ch=None, level='debutant', typ='serie', corr=None: (slug, {'category': 'exercices', 'type': typ, 'chapter': ch, 'level': level, 'title': title, 'description': desc, 'file': path, 'correction': corr})
X = lambda slug, path, title, desc, kind, year=None, session=None, corr=None: (slug, {'category': 'examens', 'kind': kind, 'title': title, 'description': desc, 'year': year, 'session': session, 'file': path, 'correction': corr})

SPEC = [
  # ── Algorithmique (M102) ──
  C('algorithmique', A + 'resume-theorique-m102', 'Cours complet : algorithmique et premiers pas en Python', 'Support officiel du module M102 : analyser un problème, écrire et structurer un algorithme, organiser les données, puis programmer et déployer en Python.'),
  C('algorithmique', A + 'Les_Tableaux_en_Algorithme 1.pptx', 'Diaporama : les tableaux en algorithme', 'Diaporama du formateur : déclaration, parcours et opérations sur les tableaux.', 'prof', 'ch5'),
  C('algorithmique', A + 'Fonctions_et_Procédures', 'Diaporama : fonctions et procédures', 'Diaporama du formateur, avec l’équivalent en Python de chaque notion.', 'prof', 'ch7', 'intermediaire'),
  C('algorithmique', A + 'description de l\'exam', 'Ce qu’il faut réviser pour le 1er contrôle', 'Consignes du formateur : conditions et conditions imbriquées, sans boucles, avec MOD et DIV.', 'prof', 'ch3'),
  E('algorithmique', A + 'Exercices du prof (1er control)/ALGO PART 1EXO.pdf', 'Série du formateur — affectation et premiers algorithmes', 'Document original de la série (1er contrôle).', 'ch2'),
  E('algorithmique', A + 'Exercices du prof (1er control)/Exercices_sur_les_Op', 'Série du formateur — opérateurs logiques et conditions', 'Document original de la série (1er contrôle).', 'ch3'),
  E('algorithmique', A + 'Exercices du prof (1er control)/exercices_complets CONDITION 2.pdf', 'Série du formateur — conditions (2)', 'Document original : à consulter sur le Drive (les valeurs numériques ne se convertissent pas correctement en texte).', 'ch3', 'intermediaire'),
  E('algorithmique', A + 'Exercices du prof (1er control)/exercices_si_imbrique.pdf', 'Série du formateur — Si imbriqués', 'Document original de la série (1er contrôle).', 'ch3', 'intermediaire'),
  E('algorithmique', A + 'EXO tantque', 'Série du formateur — Tant que et Répéter', 'Document original de la série (2e contrôle).', 'ch4', 'intermediaire'),
  E('algorithmique', A + 'NV EXERCICES  Boucle', 'Nouveaux exercices — boucles', 'Document original de la série (2e contrôle).', 'ch4', 'intermediaire'),
  E('algorithmique', A + 'NV EXERCICES TABLEAUX', 'Nouveaux exercices — tableaux', 'Document original : tableaux, fonctions et tableaux à deux dimensions.', 'ch5', 'avance'),
  E('algorithmique', A + 'Exercices_sur_les_Tableaux_en_Algorithme', 'Exercices sur les tableaux en algorithme', 'Document original de la série.', 'ch5', 'intermediaire'),
  X('algorithmique', A + 'exemple d\'un exercice pris d\'un exam (1er control)/L\'énoncé', '1er contrôle — Validation d’une candidature d’emploi', 'Exercice 4 du 1er contrôle (10 pts) : conditions imbriquées. Photos de l’énoncé et du corrigé manuscrit du formateur.', 'cc', None, '1er contrôle', A + 'exemple d\'un exercice pris d\'un exam (1er control)/Le corrigé du prof'),
  # ── Python ──
  C('python', P + 'cours/Cours_Complet_de_Python', 'Python de A à Z : variables, conditions, boucles et fonctions', 'Diaporama de cours : variables et types, conditions, boucles, fonctions et structures de données, avec des exemples de code.', 'prof'),
  C('python', P + 'cours/python_chaine', 'Notebook : chaînes de caractères et fonctions', 'Carnet Jupyter du cours, à ouvrir dans Jupyter, VS Code ou Google Colab.', 'exemple', 'ch3', 'intermediaire'),
  E('python', P + 'Exercices/EXERCICE EN PYTHON.pdf', 'Exercices en Python — affichage, saisie, conditions, boucles', 'Document original de la série.', 'ch1'),
  E('python', P + 'Exercices/Exercices des boucles', 'Exercices sur les boucles', 'Document original : 10 exercices avec le résultat attendu.', 'ch2'),
  E('python', P + 'Exercices/exercices_break', 'break et continue', 'Document original : exercices de traçage sur break et continue.', 'ch2', 'intermediaire'),
  E('python', P + 'Exercices/Exercices_sur_les_Tableaux_en_Python', 'Exercices sur les listes (tableaux) en Python', 'Document original de la série.', 'ch4', 'intermediaire'),
  E('python', P + 'Exercices/exo_chaine.py', 'Chaînes de caractères — exercices résolus', 'Fichier Python original avec les solutions.', 'ch3', 'intermediaire'),
  # ── POO (M103) ──
  C('poo', 'POO/cours/Cours d_Office/resume-theorique-m103-POO.pdf', 'Manuel de cours POO : classes, héritage, polymorphisme et modules', 'Manuel officiel du module M103 : paradigme objet, piliers de la POO, exceptions, expressions régulières, modules et bibliothèques.'),
  C('poo', 'POO/cours/m103-resume-cours-theorique', 'Résumé POO en Python : classes, exceptions et interfaces graphiques', 'Du procédural à l’objet, héritage, encapsulation et abstraction, puis la POO en Python jusqu’aux interfaces graphiques.', 'resume'),
  E('poo', 'POO/cours/connaitre-les-principaux-paliers', 'TP : héritage, polymorphisme, encapsulation et abstraction', 'Activité pratique officielle sur les piliers de la POO : héritage, polymorphisme, niveaux de visibilité, classes abstraites et interfaces.', None, 'intermediaire', 'tp'),
  E('poo', 'POO/Exercise en Tkinter', 'Exercice : interface graphique avec Tkinter', 'Photo de l’énoncé : interface graphique en Python avec Tkinter.', None, 'avance', 'tp'),
  X('poo', 'POO/examens/CC/CC 1', 'Contrôle continu n°1 — POO', 'Sujet photographié (4 pages).', 'cc', None, 'CC1'),
  X('poo', 'POO/examens/CC/CC 2', 'Contrôle continu n°2 — POO', 'Sujet photographié.', 'cc', None, 'CC2'),
  X('poo', 'POO/examens/CC/CC3', 'Contrôle continu n°3 — POO', 'Sujet photographié (2 pages).', 'cc', None, 'CC3'),
  X('poo', 'POO/examens/EFM', 'EFM — POO', 'Sujet photographié.', 'efm'),
  # ── HTML / CSS (M104) ──
  C('html-css', HTML + 'M104-Recap-Module2', 'Récap HTML — contenu, chemins et liens', 'Module 2 du cours HTML.', 'pdf', 'ch1'),
  C('html-css', HTML + 'M104-Recap-Module3', 'Récap HTML — listes et tableaux', 'Module 3 du cours HTML.', 'pdf', 'ch2'),
  C('html-css', HTML + 'M104-Recap-Module4', 'Récap HTML — multimédia', 'Module 4 du cours HTML : images, audio, vidéo, iframe.', 'pdf', 'ch1'),
  C('html-css', HTML + 'M104-Recap-Module5', 'Récap HTML — structuration d’un site statique', 'Module 5 du cours HTML : balises sémantiques et organisation des pages.', 'pdf', 'ch3'),
  C('html-css', HTML + 'M104-Recap-Module6', 'Récap HTML — formulaires', 'Module 6 du cours HTML.', 'pdf', 'ch2'),
  C('html-css', CSS + 'Cours/M104-Recap-CSS-Module1', 'Récap CSS 1 — syntaxe et sélecteurs', 'Module 1 du cours CSS.', 'pdf', 'ch4'),
  C('html-css', CSS + 'Cours/M104-Recap-CSS-Module2', 'Récap CSS 2 — couleurs, unités et typographie', 'Module 2 du cours CSS.', 'pdf', 'ch4'),
  C('html-css', CSS + 'Cours/M104-Recap-CSS-Module3', 'Récap CSS 3 — modèle de boîte', 'Module 3 du cours CSS.', 'pdf', 'ch4'),
  C('html-css', CSS + 'Cours/M104-Recap-CSS-Module4', 'Récap CSS 4 — affichage et positionnement', 'Module 4 du cours CSS.', 'pdf', 'ch5', 'intermediaire'),
  C('html-css', CSS + 'Cours/M104-Recap-CSS-Module5', 'Récap CSS 5 — Flexbox et responsive', 'Module 5 du cours CSS.', 'pdf', 'ch6', 'intermediaire'),
  C('html-css', CSS + 'Cours/M104-Recap-CSS-Module6', 'Récap CSS 6 — transitions, animations et template', 'Module 6 du cours CSS.', 'pdf', 'ch6', 'avance'),
  C('html-css', CSS + 'Bootstrap/Bootstrap_cour.pdf', 'Cours Bootstrap', 'Grille, composants et utilitaires de Bootstrap.', 'pdf', 'ch7', 'intermediaire'),
  C('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Aide-Memoire-CSS.pdf', 'Aide-mémoire CSS', 'Les propriétés CSS essentielles sur quelques pages.', 'resume', 'ch4'),
  C('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Introduction au modèle', 'Introduction à Flexbox', 'Document du formateur sur le modèle des boîtes flexibles.', 'prof', 'ch5', 'intermediaire'),
  C('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Les Sélecteurs CSS/selecteurs.pdf', 'Les sélecteurs CSS', 'Support sur tous les types de sélecteurs.', 'prof', 'ch4'),
  C('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Pseudo classes/Les pseudo classes.pdf', 'Les pseudo-classes', 'Support sur :hover, :nth-child et les autres pseudo-classes.', 'prof', 'ch4', 'intermediaire'),
  C('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Les Transitions/Les transitions CSS', 'Les transitions CSS', 'Document du formateur.', 'prof', 'ch6', 'intermediaire'),
  C('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Les Animations/Exemples des animations.docx', 'Exemples d’animations CSS', 'Exemples commentés de @keyframes.', 'exemple', 'ch6', 'intermediaire'),
  *[E('html-css', CSS + f'Exercices/M104-Cahier-Exercices-CSS-Module{n}', f'Cahier d’exercices CSS — module {n}', f'Cahier original du module {n}, avec son corrigé.', ch, lv, 'serie', CSS + f'Support complet (généré)/03 — Corrigés/M104-Corrige-Cahier-CSS-Module{n}.pdf') for n, ch, lv in [(1,'ch4','debutant'),(2,'ch4','debutant'),(3,'ch4','debutant'),(4,'ch5','intermediaire'),(5,'ch6','intermediaire'),(6,'ch6','avance')]],
  E('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Les Sélecteurs CSS/Exercice selecteurs css.pdf', 'Exercice sur les sélecteurs CSS', 'Énoncé et correction du formateur.', 'ch4', 'debutant', 'serie', CSS + 'Bonus (ça vaut le coup de vérifier)/Les Sélecteurs CSS/Exercice selecteurs css correction.docx'),
  E('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Les Sélecteurs CSS/exercices selecteurs.pdf', 'Exercices sur les sélecteurs (2)', 'Série complémentaire.', 'ch4'),
  E('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/Les Transitions/exercice animation et transition.pdf', 'Exercice : animations et transitions', 'Série sur transition et @keyframes.', 'ch6', 'intermediaire'),
  E('html-css', CSS + 'Bonus (ça vaut le coup de vérifier)/TP9_Web flexbox.pdf', 'TP 9 — Flexbox', 'Travaux pratiques de mise en page avec Flexbox.', 'ch5', 'intermediaire', 'tp'),
  E('html-css', CSS + 'Bootstrap/exercices cartes bootstrap.pdf', 'Exercices — cartes Bootstrap', 'Reproduire des cartes avec les composants Bootstrap.', 'ch7', 'intermediaire'),
  E('html-css', CSS + 'Le css (sous forme de groupes)/CSS-Travaux', 'Travaux de groupe CSS — 8 sujets', 'Huit projets de mise en page à réaliser en équipe.', 'ch6', 'avance', 'tp'),
  E('html-css', WS + 'Partie HTML/exercice.jpg', 'Exercice HTML (photo)', 'Énoncé photographié.', 'ch1'),
  X('html-css', WS + 'Exams/Controles Continues/Bonus/CONTROLE 1 html V1.pdf', 'Contrôle 1 HTML — variante 1', 'Sujet de contrôle continu.', 'cc', None, 'CC1'),
  X('html-css', WS + 'Exams/Controles Continues/Bonus/CONTROLE 1 html V2', 'Contrôle 1 HTML — variante 2', 'Sujet de contrôle continu.', 'cc', None, 'CC1'),
  X('html-css', WS + 'Exams/Controles Continues/Bonus/CONTROLE 1 html V3 (part 1)', 'Contrôle 1 HTML — variante 3 (partie 1)', 'Sujet photographié.', 'cc', None, 'CC1'),
  X('html-css', WS + 'Exams/Controles Continues/Bonus/CONTROLE 1 html V3 (part 2)', 'Contrôle 1 HTML — variante 3 (partie 2)', 'Sujet photographié.', 'cc', None, 'CC1'),
  X('html-css', WS + 'Exams/Controles Continues/CC1', 'Contrôle continu n°1 — exemple', 'Sujet photographié.', 'cc', None, 'CC1'),
  X('html-css', WS + 'Exams/Controles Continues/CC2/ex-1', 'Contrôle continu n°2 — exemple 1', 'Sujet photographié (2 pages).', 'cc', None, 'CC2'),
  X('html-css', WS + 'Exams/Controles Continues/CC2/d_autres exemples/M104 Web statique', 'Contrôle n°2 — Web statique', 'Sujet de contrôle continu.', 'cc', None, 'CC2'),
  X('html-css', WS + 'Exams/Controles Continues/CC2/d_autres exemples', 'Contrôle continu n°2 — autres exemples', 'Sujets photographiés.', 'cc', None, 'CC2'),
  X('html-css', WS + 'Exams/Controles Continues/CC3/ex-1', 'Contrôle continu n°3 — exemple 1', 'Sujet photographié.', 'cc', None, 'CC3'),
  X('html-css', WS + 'Exams/Controles Continues/CC3/ex-2', 'Contrôle continu n°3 — exemple 2', 'Sujet photographié (2 pages).', 'cc', None, 'CC3'),
  *[X('html-css', WS + f'Exams/EFM Régionaux/{f}', t, 'Sujet d’EFM régional.', 'regional', y) for f, t, y in [
     ('EFM 2022.pdf', 'EFM 2022', 2022), ('EFM CASA 2023 V1.pdf', 'EFM Casablanca 2023 — V1', 2023), ('EFM CFM.pdf', 'EFM CFM', None),
     ('EFM FES MEKNES 2023.pdf', 'EFM Fès-Meknès 2023', 2023), ('EFM KENITRA 2023.pdf', 'EFM Kénitra 2023', 2023), ('EFM RABAT 2022.pdf', 'EFM Rabat 2022', 2022),
     ('EFM Rabat 2022 V2.pdf', 'EFM Rabat 2022 — V2', 2022), ('EFM SETTAT 2022.pdf', 'EFM Settat 2022', 2022), ('EFM TTA 2023.pdf', 'EFM Tanger-Tétouan-Al Hoceïma 2023', 2023)]],
  # ── PHP (M107) ──
  C('php', WD + 'Cours/resume-theorique-M107-SitesWebDynamiques.pdf', 'Manuel de cours PHP : du client/serveur au MVC', 'Manuel officiel du module M107 : architecture client/serveur, langage PHP, accès et sécurisation des données, MVC et API REST.'),
  C('php', WD + 'Cours/resume-theorique-m107-2203', 'Résumé de cours PHP : client/serveur, PHP, données et MVC', 'Résumé théorique (77 h) du même programme, plus court que le manuel.', 'resume'),
  C('php', WD + 'Les TPs/Tps/Difference-MySQLi-PDO.pdf', 'Différences entre MySQLi et PDO', 'Comparatif des deux méthodes d’accès à MySQL en PHP.', 'prof', 'ch5', 'intermediaire'),
  C('php', WD + 'Les TPs/Tps/la Base en PHP/PHP-dates.pdf', 'Les dates en PHP', 'date(), mktime(), DateTime et formats.', 'prof', 'ch1'),
  E('php', WD + 'Cours/tp-m107-1', 'Manuel de TP PHP : du client/serveur au MVC', 'Travaux pratiques officiels qui suivent les quatre parties du cours PHP.', None, 'intermediaire', 'tp'),
  *[E('php', WD + f'Les TPs/Tps/{d}/M107_TP{n}.pdf', f'TP {n} — {t}', desc, ch, lv, 'tp') for d, n, t, desc, ch, lv in [
     ('la Base en PHP', '1', 'les bases de PHP', 'Variables, opérateurs et affichage.', 'ch1', 'debutant'),
     ('la Base en PHP', '1++', 'les bases de PHP (suite)', 'Exercices supplémentaires du TP 1.', 'ch1', 'debutant'),
     ('la Base en PHP', '2', 'conditions et boucles', 'Structures de contrôle en PHP.', 'ch1', 'debutant'),
     ('la Base en PHP', '3', 'tableaux et fonctions', 'Tableaux indexés, associatifs et fonctions.', 'ch2', 'debutant'),
     ('la Base en PHP', '4', 'formulaires', 'Récupérer et valider des données de formulaire.', 'ch3', 'intermediaire'),
     ('des exercices Avancé', '5', 'exercices avancés', 'Série d’exercices avancés.', 'ch2', 'avance'),
     ('des exercices Avancé', '6', 'exercices avancés (2)', 'Série d’exercices avancés.', 'ch3', 'avance'),
     ('appliquation des concepts POO', '7', 'POO en PHP', 'Classes, objets, constructeurs.', 'ch4', 'intermediaire'),
     ('appliquation des concepts POO', '8', 'POO en PHP (2)', 'Héritage et encapsulation.', 'ch4', 'avance'),
     ('CRUD', '9', 'CRUD avec MySQL', 'Créer, lire, modifier et supprimer des enregistrements.', 'ch5', 'avance'),
     ('CRUD', '10', 'CRUD avec MySQL (2)', 'Suite du projet CRUD.', 'ch5', 'avance')]],
  E('php', WD + 'Les TPs/Tps/CRUD/Exercice.pdf', 'Exercice CRUD', 'Énoncé d’application CRUD.', 'ch5', 'avance', 'tp'),
  E('php', WD + 'Les TPs/Tps/CRUD/CRUD-1.jpg', 'Exercice CRUD (photo)', 'Énoncé photographié.', 'ch5', 'avance', 'tp'),
  E('php', WD + 'Les TPs/Tps/TP-4.jpeg', 'TP 4 (photo)', 'Énoncé photographié du TP 4.', 'ch3', 'intermediaire', 'tp'),
  X('php', WD + 'Examens/CC/CC1', 'Contrôle continu n°1 — PHP', 'Sujet photographié (2 pages) avec la correction en fichiers PHP.', 'cc', None, 'CC1', WD + 'Examens/CC/CC1/correction'),
  X('php', WD + 'Examens/CC/CC2/CC-2-web', 'Contrôle continu n°2 — PHP', 'Sujet de contrôle continu.', 'cc', None, 'CC2'),
  X('php', WD + 'Examens/EFM/EFM-CASA 2025/V1', 'EFM Casablanca 2025 — V1 (gestion d’un zoo)', 'Sujet photographié, avec le projet corrigé (ZIP).', 'regional', 2025, 'V1', WD + 'Examens/EFM/EFM-CASA 2025/V1/correction gestionzoo'),
  X('php', WD + 'Examens/EFM/EFM-CASA 2025/V2', 'EFM Casablanca 2025 — V2 (gestion des visiteurs)', 'Sujet photographié, avec le projet corrigé (ZIP).', 'regional', 2025, 'V2', WD + 'Examens/EFM/EFM-CASA 2025/V2/correction gestion_visiteur'),
  X('php', WD + 'Examens/EFM/EFM-CASA 2025/Dernier', 'EFM Casablanca 2025 — dernière épreuve', 'Sujet photographié (3 pages).', 'regional', 2025),
  X('php', WD + 'Examens/EFM/EFM-Casa-2022', 'EFM Casablanca 2022 — V1 et V2', 'Les deux variantes du sujet.', 'regional', 2022),
  X('php', WD + 'Examens/EFM/EFM-Rabat_2024.pdf', 'EFM Rabat 2024', 'Sujet d’EFM régional.', 'regional', 2024),
  X('php', WD + 'Examens/EFM/EFM-TTA-V1 2022.pdf', 'EFM Tanger-Tétouan-Al Hoceïma 2022 — V1', 'Sujet d’EFM régional.', 'regional', 2022),
  X('php', WD + 'Examens/EFM/EFM TTA-V2.pdf', 'EFM Tanger-Tétouan-Al Hoceïma — V2', 'Sujet d’EFM régional.', 'regional'),
  # ── Bases de données (M106) ──
  C('bases-de-donnees', BD + 'Cours/resume-theorique-m106-partie1', 'Cours bases de données — partie 1 : concevoir une base (MCD, MLD)', 'Analyse du cahier des charges, modèles conceptuel et logique, normalisation. Version allégée (3,5 Mo).'),
  C('bases-de-donnees', BD + 'Cours/résumer théorique-M106', 'Cours complet bases de données : conception, MySQL et SQL', 'Tout le module M106 : concevoir la base, préparer le serveur MySQL, écrire des requêtes SQL et administrer une base (13 Mo).', 'resume'),
  E('bases-de-donnees', BD + 'Cours/tp-m106', 'Manuel de TP bases de données : modélisation, MySQL et SQL', 'Travaux pratiques officiels : du cahier des charges aux requêtes SQL.', None, 'intermediaire', 'tp'),
  X('bases-de-donnees', BD + 'Examens/CC/CC2', 'Contrôle continu n°2 — bases de données', 'Sujet photographié.', 'cc', None, 'CC2'),
  X('bases-de-donnees', BD + 'Examens/CC/CC3', 'Contrôle continu n°3 — bases de données', 'Sujet photographié (3 pages, dont les questions de cours).', 'cc', None, 'CC3'),
  X('bases-de-donnees', BD + 'Examens/EFM', 'EFM — bases de données', 'Sujet photographié (2 pages).', 'efm'),
  # ── JavaScript (M105) ──
  C('javascript', JS + 'Cours/resume-theorique-m105', 'Cours complet JavaScript : bases, DOM, événements et jQuery', 'Support officiel du module M105 : rôle de JavaScript, syntaxe et fonctions, manipulation du DOM, événements et formulaires, jQuery et AJAX.'),
  E('javascript', JS + 'Cours/tp-m105', 'Manuel de TP JavaScript : syntaxe, DOM, événements et AJAX', 'Travaux pratiques officiels qui suivent les cinq parties du cours JavaScript.', None, 'intermediaire', 'tp'),
  X('javascript', JS + 'examens/CC/CC1/CC1M105', 'Contrôle continu n°1 — JavaScript (2025, V1)', 'Sujet au format Word.', 'cc', 2025, 'CC1'),
  X('javascript', JS + 'examens/CC/CC2', 'Contrôle continu n°2 — JavaScript', 'Sujet photographié (2 pages).', 'cc', None, 'CC2'),
  X('javascript', JS + 'examens/EFM/EFM-CASA 2022', 'EFM Casablanca 2022 — V1', 'Sujet photographié (2 pages) avec une correction en HTML/JS.', 'regional', 2022, 'V1', JS + 'examens/EFM/EFM-CASA 2022/correction'),
  *[X('javascript', JS + f'examens/EFM/{f}', t, 'Sujet d’EFM régional.', 'regional', y) for f, t, y in [
     ('EFM CASA 2024.pdf', 'EFM Casablanca 2024', 2024), ('EFM CASA 2025 V1.pdf', 'EFM Casablanca 2025 — V1', 2025), ('EFM CASA 2025 V2.pdf', 'EFM Casablanca 2025 — V2', 2025),
     ('EFM Casa-Settat 2022.pdf', 'EFM Casablanca-Settat 2022', 2022), ('EFM Casa_Settat 2024.pdf', 'EFM Casablanca-Settat 2024', 2024), ('EFM FES 2022.pdf', 'EFM Fès 2022', 2022),
     ('EFM-CASA 2023 V2.pdf', 'EFM Casablanca 2023 — V2', 2023), ('EFM-Fes_Meknes 2022.pdf', 'EFM Fès-Meknès 2022', 2022), ('EFM-Rabat 2023.pdf', 'EFM Rabat 2023', 2023)]],
  X('javascript', JS + 'examens/EFM/EFM-TTA', 'EFM Tanger-Tétouan-Al Hoceïma', 'Sujet photographié (3 pages).', 'regional'),
  # ── Sécurité (M108) ──
  C('securite-informatique', 'Sécurité/cours/resume-theorique-m108-SSI.pdf', 'Cours complet sécurité : attaques, données et applications web', 'Support officiel du module M108 : types d’attaques et protection, confidentialité des données, sécurisation des services et pare-feux.'),
  C('securite-informatique', 'Sécurité/cours/résumer/resume_securite_Partie1.docx', 'Fiche résumé : système d’information et notion de sécurité', 'Définitions du SI et de la SSI, types de systèmes et premières notions de sécurité, avec des exemples concrets.', 'resume'),
  C('securite-informatique', 'Sécurité/cours/résumer/partie_dernier', 'Fiche résumé : sécuriser un service et protéger les utilisateurs', 'Obfuscation du code, règles de protection des données, droits d’accès et accès sécurisé.', 'resume'),
  E('securite-informatique', 'Sécurité/cours/tp-m108.pdf', 'Manuel de TP sécurité des systèmes d’information', 'Travaux pratiques officiels du module M108.', None, 'intermediaire', 'tp'),
  X('securite-informatique', 'Sécurité/EFM', 'EFM — sécurité informatique', 'Sujet photographié.', 'efm'),
  # ── Culture numérique ──
  C('culture-numerique', 'Culture numérique/Cours/resume-cours-theorique-culture', 'Guide de cours : culture et techniques du numérique', 'Guide de soutien officiel de la compétence, du fonctionnement de l’ordinateur aux outils numériques.'),
  C('culture-numerique', 'Culture numérique/Cours/Cours d_Office/manuel-de-cours', 'Manuel de cours : techniques avancées du numérique', 'Manuel officiel de 1re année, suite du guide de cours.', 'pdf', 'ch3'),
  C('culture-numerique', 'Culture numérique/Cours/résumer/l_Essentiel', 'L’essentiel : concepts fondamentaux de l’informatique', 'Résumé de la formatrice : informatique et digitalisation, numérisation, fondamentaux des systèmes informatiques.', 'resume'),
  C('culture-numerique', 'Culture numérique/Cours/COURS WORD.pdf', 'Cours Word', 'Mise en forme, styles et documents longs avec Word.', 'prof', 'ch3'),
  C('culture-numerique', 'Culture numérique/Cours/convertion des Bases/conversion des bases 1.docx', 'Conversion des bases', 'Binaire, décimal, hexadécimal : méthodes de conversion.', 'prof', 'ch1'),
  E('culture-numerique', 'Culture numérique/Cours/Cours d_Office/manuel-des-travaux', 'Manuel de TP : techniques avancées du numérique', 'Travaux pratiques officiels de 1re année.', 'ch3', 'intermediaire', 'tp'),
  E('culture-numerique', 'Culture numérique/Cours/convertion des Bases/TD Conversion', 'TD — conversion des bases', 'Travaux dirigés.', 'ch1'),
  E('culture-numerique', 'Culture numérique/Cours/convertion des Bases/Série d_exercices.pdf', 'Série d’exercices — conversion des bases', 'Document original de la série.', 'ch1'),
  E('culture-numerique', 'Culture numérique/Cours/CMD/TP-1 cmd.pdf', 'TP 1 — l’invite de commandes', 'Premières commandes Windows (CMD).', 'ch1', 'debutant', 'tp'),
  E('culture-numerique', 'Culture numérique/Cours/CMD/TP-2.pdf', 'TP 2 — l’invite de commandes', 'Suite des commandes CMD.', 'ch1', 'intermediaire', 'tp'),
  E('culture-numerique', 'Culture numérique/Cours/CMD/TP-cmd les bases.jpg', 'TP — les bases de CMD (photo)', 'Énoncé photographié.', 'ch1', 'debutant', 'tp'),
  X('culture-numerique', 'Culture numérique/Examens/EFM/EFM.pdf', 'EFM — culture numérique', 'Sujet d’EFM.', 'efm'),
  # ── Métier et formation (M101) ──
  C('metier-formation', 'Métier formation/Développement Digital METIER ET FORMATION/guide-de-soutien', 'Guide du module : le métier et la démarche de formation', 'Les options Full Stack, Mobile et RV/RA, les exigences du métier, le programme et la stratégie de formation de l’OFPPT.', 'prof'),
  C('metier-formation', 'Métier formation/Support Métier/Support Métier Complémentaire .pdf', 'Support complémentaire : le métier et le programme de formation', 'Le métier tel que défini par les professionnels, puis la démarche de formation par compétences.', 'pdf', 'ch2'),
  C('metier-formation', 'Métier formation/Droits & Obligations Glossaire/Droits-Obligations-Glossaire.pdf', 'Droits, obligations et glossaire des sigles', 'Le règlement du stagiaire et la liste officielle des sigles utilisés à l’OFPPT.', 'pdf', 'ch4'),
  C('metier-formation', 'Métier formation/Résumé fait par moi.txt', 'Notes de cours d’un stagiaire', 'Résumé personnel : sigles, objectifs de l’OFPPT, modes de formation, qualités et tâches du développeur.', 'resume', 'ch1'),
  X('metier-formation', 'Métier formation/Exemple de Controle/Variante 1.png', 'Contrôle — variante 1', 'Objectifs de l’OFPPT et modes de formation (30 min).', 'cc', None, 'V1'),
  X('metier-formation', 'Métier formation/Exemple de Controle/Variante 2.png', 'Contrôle — variante 2', 'Le métier de développeur digital et ses aptitudes (30 min).', 'cc', None, 'V2'),
  X('metier-formation', 'Métier formation/Exemple de EFM', 'EFM — Métier et formation', 'Acronymes, options, conditions d’admission, niveaux et formation hybride.', 'efm'),
]

# Crédits « Proposé par … » pour les documents envoyés par des stagiaires (chemin Drive → nom à afficher)
CREDITS = {
  # 'Javascript/examens/EFM/EFM CASA 2024.pdf': 'Sara E. — Groupe 103',
}

out = {}
for slug, r in SPEC:
    r = dict(r)
    if r['file'] in CREDITS: r['credit'] = CREDITS[r['file']]
    r['file'] = link(r['file'])
    if r.get('correction'): r['correction'] = link(r['correction'])
    else: r.pop('correction', None)
    r['source'] = 'drive'
    out.setdefault(slug, []).append(r)

with open(OUT, 'w', encoding='utf-8') as f:
    f.write('// Fichier généré par scripts/build_drive.py — documents réels déposés sur le Drive du groupe.\n')
    f.write('// Pour ajouter un document : complétez SPEC dans le script, puis relancez-le.\n')
    f.write('export default ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
print({k: len(v) for k, v in out.items()}, sum(len(v) for v in out.values()))
