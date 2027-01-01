// Index de recherche unique : pages, matières, chapitres et toutes les ressources.
import { SUBJECTS, getSubject, CATEGORIES } from '../data/subjects.js';
import { RESOURCES } from '../data/resources.js';
import { COURS_KINDS, EXERCICE_TYPES, EXAM_KINDS } from '../data/resourceTypes.js';
import { href } from './router.js';

export const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const PAGES = [
  { id: 'p-accueil', group: 'Pages', title: 'Accueil', sub: 'Présentation de DEVHUB', icon: 'Home', to: '#accueil' },
  { id: 'p-matieres', group: 'Pages', title: 'Toutes les matières', sub: '14 matières en 3 catégories', icon: 'LayoutGrid', to: '#matieres' },
  { id: 'p-apropos', group: 'Pages', title: 'À propos', sub: 'Le projet DEVHUB', icon: 'Info', to: '#a-propos' },
  { id: 'p-contact', group: 'Pages', title: 'Contact', sub: 'Envoyer un message, proposer un document', icon: 'Mail', to: '#contact' },
  { id: 'p-editeur', group: 'Pages', title: 'Éditeur HTML/CSS/JS', sub: 'Tester du HTML, CSS et JavaScript', icon: 'Code2', to: '#editeur' },
];

function resourceItem(r) {
  const s = getSubject(r.subject);
  if (r.category === 'cours') {
    const k = COURS_KINDS[r.kind];
    return { group: 'Cours & documentations', icon: k.icon, color: k.color, sub: `${s.name} · ${k.label}`, to: href.doc(r.id) };
  }
  if (r.category === 'exercices') {
    return { group: 'Exercices', icon: 'PencilRuler', color: s.color, sub: `${s.name} · ${EXERCICE_TYPES[r.type].label}`, to: href.subject(r.subject, 'exercices'), open: { exercise: r.id } };
  }
  return { group: 'Examens & EFM', icon: 'GraduationCap', color: EXAM_KINDS[r.kind].color, sub: `${s.name} · ${EXAM_KINDS[r.kind].label}${r.year ? ` · ${r.year}` : ""}`, to: r.quiz ? href.quiz(r.subject) : href.subject(r.subject, 'examens'), open: r.quiz ? null : { exam: r.id } };
}

let INDEX = null;
function build() {
  INDEX = [
    ...PAGES,
    ...SUBJECTS.map((s) => ({ id: 's-' + s.slug, group: 'Matières', title: s.name, sub: CATEGORIES.find((c) => c.id === s.category).title, icon: s.icon, color: s.color, to: href.subject(s.slug), extra: s.description })),
    ...SUBJECTS.flatMap((s) => s.chapters.map((c) => ({ id: `ch-${s.slug}-${c.id}`, group: 'Chapitres', title: c.title, sub: s.name, icon: s.icon, color: s.color, to: href.subject(s.slug), open: { chapter: c.id } }))),
    ...RESOURCES.map((r) => ({ id: r.id, title: r.title, extra: r.description, ...resourceItem(r) })),
  ].map((it) => ({ ...it, _t: norm(it.title), _x: norm(`${it.sub} ${it.extra || ''}`) }));
}

export function search(q, limit = 40) {
  if (!INDEX) build();
  const words = norm(q).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const scored = [];
  for (const it of INDEX) {
    let score = 0;
    for (const w of words) {
      if (it._t.startsWith(w)) score += 6;
      else if (it._t.includes(w)) score += 4;
      else if (it._x.includes(w)) score += 1;
      else { score = 0; break; }
    }
    if (score) scored.push([score + (it.group === 'Matières' ? 1 : 0) + (it.group === 'Pages' ? 1 : 0), it]);
  }
  // Les groupes sont ordonnés selon leur meilleur résultat, pour que « Entrée » ouvre le plus pertinent.
  const top = scored.sort((a, b) => b[0] - a[0]).slice(0, limit);
  const best = {};
  top.forEach(([sc, it]) => { best[it.group] = Math.max(best[it.group] || 0, sc); });
  return top.sort((a, b) => (best[b[1].group] - best[a[1].group]) || (a[1].group < b[1].group ? -1 : a[1].group > b[1].group ? 1 : 0) || (b[0] - a[0])).map((x) => x[1]);
}

// Pont entre la recherche et les pages : élément à ouvrir après la navigation.
let pendingOpen = null;
export const setPendingOpen = (o) => { pendingOpen = o; };
export const takePendingOpen = (key) => {
  if (pendingOpen && pendingOpen[key]) { const v = pendingOpen[key]; pendingOpen = null; return v; }
  return null;
};
