// Point d'entrée du pré-rendu : génère le HTML de chaque page et ses métadonnées (titre, description, aperçu).
import { renderToString } from 'react-dom/server';
import App, { titleOf } from './App.jsx';
import { setServerPath, parse, hashOfPath, pathOf } from './lib/router.js';
import { SUBJECTS, CATEGORIES, getSubject, getCategory } from './data/subjects.js';
import { RESOURCES, getResource, countsOf } from './data/resources.js';
import { QUIZ_SUBJECTS } from './data/quizzes.js';
import { SECTIONS } from './data/resourceTypes.js';

export function render(path) {
  setServerPath(path);
  return renderToString(<App />);
}

const DEFAULT_DESC = 'Cours, exercices corrigés, EFM et examens blancs des 14 matières du Développement Digital (OFPPT), au même endroit.';

export function meta(path) {
  const hash = hashOfPath(path);
  const r = parse(hash);
  let description = DEFAULT_DESC;
  if (r.page === 'matiere') {
    const s = getSubject(r.slug);
    if (s) {
      const c = countsOf(s.slug);
      const sec = SECTIONS.find((x) => x.id === r.section);
      description = r.section === 'cours'
        ? `${s.name} : ${s.description} ${c.cours} cours, ${c.exercices} exercices et ${c.examens} sujets d’examen.`
        : `${s.name} — ${sec.label} : ${sec.desc}`;
    }
  } else if (r.page === 'doc') {
    const x = getResource(r.id);
    if (x) description = `${getSubject(x.subject).name} — ${x.description}`;
  } else if (r.page === 'matieres' && r.category) {
    const c = getCategory(r.category);
    if (c) description = `${c.title} : ${c.description}`;
  } else if (r.page === 'qcm') {
    const s = r.slug && getSubject(r.slug);
    description = s ? `Examen blanc interactif de ${s.name} : questions à choix multiple, score et corrections détaillées.` : 'Examens blancs interactifs : QCM chronométrés avec corrections, pour chaque matière.';
  } else if (r.page === 'contact') description = 'Contacter DEVHUB ou proposer un cours, un exercice ou un sujet d’examen.';
  else if (r.page === 'editeur') description = 'Éditeur HTML, CSS et JavaScript en ligne avec aperçu en direct, sans rien installer.';
  else if (r.page === 'a-propos') description = 'DEVHUB, le centre de ressources des stagiaires en Développement Digital.';
  return { title: titleOf(r), description: description.replace(/\s+/g, ' ').trim().slice(0, 300) };
}

// Toutes les pages à générer
export function routes() {
  const list = ['accueil', 'matieres', 'a-propos', 'contact', 'editeur', 'qcm'];
  CATEGORIES.forEach((c) => list.push('matieres-' + c.id));
  SUBJECTS.forEach((s) => ['', '-exercices', '-examens'].forEach((x) => list.push('matiere-' + s.slug + x)));
  RESOURCES.filter((x) => x.category === 'cours').forEach((x) => list.push('doc-' + x.id));
  QUIZ_SUBJECTS.forEach((slug) => list.push('qcm-' + slug));
  return list.map(pathOf);
}
