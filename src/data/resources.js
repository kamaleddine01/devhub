// ─────────────────────────────────────────────────────────────
// Bibliothèque centrale des ressources.
//
// Chaque matière a son fichier dans data/content/<slug>.js.
// Toutes les ressources suivent le même schéma :
//
//   {
//     id          (généré ci-dessous : <matière>-<c|e|x><n>)
//     subject     (généré : slug de la matière)
//     category    'cours' | 'exercices' | 'examens'
//     title, description
//     chapter     id du chapitre (cours, exercices)
//     date        'AAAA-MM-JJ' (cours) — year/session pour les examens
//     file        { url, pages?, size? } quand un document est réellement déposé, sinon null
//     correction  { url } pour un corrigé d'examen déposé, sinon null
//     content     blocs lisibles dans DEVHUB (leçons, résumés, exemples)
//     …           champs propres à la section (kind, type, level, solution, quiz…)
//   }
//
// Une ressource sans `content` ni `file` est affichée « À venir » :
// DEVHUB n'affiche jamais de lien de téléchargement qui n'existe pas.
// ─────────────────────────────────────────────────────────────
import { SUBJECTS, SUBJECT_ALIASES } from './subjects.js';
import algorithmique from './content/algorithmique.js';
import python from './content/python.js';
import poo from './content/poo.js';
import htmlCss from './content/html-css.js';
import php from './content/php.js';
import basesDeDonnees from './content/bases-de-donnees.js';
import javascript from './content/javascript.js';
import securite from './content/securite-informatique.js';
import culture from './content/culture-numerique.js';
import francais from './content/francais.js';
import arabe from './content/arabe.js';
import anglais from './content/anglais.js';
import softSkills from './content/soft-skills.js';
import pie from './content/pie.js';
import metierFormation from './content/metier-formation.js';
import DRIVE from './drive.js';
import SERIES from './series/index.js';

const CONTENT = {
  algorithmique, python, poo, 'html-css': htmlCss, php, 'bases-de-donnees': basesDeDonnees, javascript,
  'securite-informatique': securite, 'culture-numerique': culture,
  francais, arabe, anglais, 'soft-skills': softSkills, pie, 'metier-formation': metierFormation,
};

const PREFIX = { cours: 'c', exercices: 'e', examens: 'x' };

// Une ressource « fictive » : prévue au programme mais sans contenu, fichier ni quiz.
const isPlaceholder = (r) => !r.content && !r.file && !r.quiz && r.category !== 'exercices';

export const RESOURCES = SUBJECTS.flatMap((s) => (s.sources || [{ key: s.slug }]).flatMap((src) => {
  // Une matière peut regrouper plusieurs sources (ex. M102 = algorithmique + python).
  // L'identifiant garde le nom de la source (python-c3…) pour que les anciens liens et la progression restent valables.
  const key = src.key;
  const ch = (c) => (c && src.chapterPrefix && c !== 'module' ? c.replace(/^ch/, src.chapterPrefix) : c);
  const counters = { cours: 0, exercices: 0, examens: 0 };
  const series = SERIES[key] || [];
  // Un document déjà retranscrit en série n'apparaît pas une seconde fois dans la liste des documents.
  const transcribed = new Set(series.map((x) => x.file?.url));
  const drive = (DRIVE[key] || []).filter((r) => !(r.category === 'exercices' && transcribed.has(r.file.url)));
  // (sur l'ensemble de la matière : une source sans documents ne garde pas ses emplacements si une autre en a)
  const hasReal = (cat) => (s.sources || [{ key: s.slug }]).some((x) => (DRIVE[x.key] || []).some((r) => r.category === cat));
  // Dès que de vrais documents existent pour une section, les emplacements « à venir » de cette section disparaissent.
  // Un examen blanc n'est gardé qu'une fois par matière (celui de la première source).
  const own = (CONTENT[key] || []).filter((r) => !(isPlaceholder(r) && hasReal(r.category)) && !(r.quiz && key !== s.slug));
  // Identifiants stables (ils servent dans les adresses et la progression) :
  //  • contenu rédigé : numéro d'ordre par section → ajoutez toujours les nouveaux éléments à la FIN du fichier
  //  • séries : s1, s2… dans l'ordre de series/index.js (ajout à la fin également)
  //  • documents du Drive : dérivé de l'identifiant du fichier, indépendant de l'ordre
  const driveId = (r) => r.file.url.match(/\/(?:d|folders)\/([^/]+)/)[1].replace(/[^A-Za-z0-9]/g, '').slice(-8).toLowerCase();
  return [
    ...own.map((r) => ({ ...r, id: `${key}-${PREFIX[r.category]}${++counters[r.category]}` })),
    ...series.map((r, i) => ({ ...r, id: `${key}-s${i + 1}` })),
    ...drive.map((r) => ({ ...r, id: `${key}-${PREFIX[r.category]}d${driveId(r)}` })),
  ].map((r) => ({ ...r, chapter: r.category === 'examens' ? r.chapter : (ch(r.chapter) || 'module'), subject: s.slug }));
}));

// Sujets d'examen corrigés par une série DEVHUB (solvedBy = titre de la série)
for (const x of RESOURCES) {
  if (!x.solvedBy) continue;
  const sol = RESOURCES.find((r) => r.subject === x.subject && r.category === 'exercices' && r.title === x.solvedBy);
  if (sol) x.solutionId = sol.id;
  else if (typeof window === 'undefined') throw new Error('Corrigé introuvable : ' + x.solvedBy);
}

// Vérification : deux ressources ne doivent jamais partager un identifiant
if (import.meta.env?.DEV || typeof window === 'undefined') {
  const seen = new Set();
  for (const r of RESOURCES) { if (seen.has(r.id)) throw new Error('Identifiant de ressource en double : ' + r.id); seen.add(r.id); }
}

export const isAvailable = (r) => Boolean(r.content || r.file || r.quiz);
export const getResource = (id) => RESOURCES.find((r) => r.id === id);
export const resourcesOf = (slug, category) => { const k = SUBJECT_ALIASES[slug] || slug; return RESOURCES.filter((r) => r.subject === k && (!category || r.category === category)); };

export function countsOf(slug) {
  const list = resourcesOf(slug);
  return {
    cours: list.filter((r) => r.category === 'cours').length,
    exercices: list.filter((r) => r.category === 'exercices').length,
    examens: list.filter((r) => r.category === 'examens').length,
    available: list.filter(isAvailable).length,
  };
}

export const TOTALS = {
  cours: RESOURCES.filter((r) => r.category === 'cours').length,
  exercices: RESOURCES.filter((r) => r.category === 'exercices').length,
  examens: RESOURCES.filter((r) => r.category === 'examens').length,
  readable: RESOURCES.filter((r) => r.content).length,
  corrected: RESOURCES.filter((r) => r.solution || r.items?.some((i) => i.solution)).length,
  documents: RESOURCES.filter((r) => r.source === 'drive').length,
  seriesItems: RESOURCES.reduce((n, r) => n + (r.items?.length || 0), 0),
};
