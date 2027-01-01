// Progression sans compte : leçons lues, exercices terminés, meilleurs scores aux examens blancs.
// Tout est stocké dans le navigateur (localStorage) ; rien n'est envoyé.
import { useSyncExternalStore } from 'react';

const KEY = 'devhub-progress';
const EMPTY = { read: {}, done: {}, best: {} };
let state = EMPTY;
let loaded = false;
const ls = new Set();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) state = { read: d.read || {}, done: d.done || {}, best: d.best || {} }; } catch { /* ignore */ }
}
function save(next) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  ls.forEach((l) => l());
}
const toggleIn = (k, id) => {
  const m = { ...state[k] };
  if (m[id]) delete m[id]; else m[id] = Date.now();
  save({ ...state, [k]: m });
};

export const toggleRead = (id) => { load(); toggleIn('read', id); };
export const toggleDone = (id) => { load(); toggleIn('done', id); };
export function recordScore(slug, pct) {
  load();
  if ((state.best[slug] ?? -1) >= pct) return false;
  save({ ...state, best: { ...state.best, [slug]: pct } });
  return true;
}
export function resetProgress() { save(EMPTY); }

export function useProgress() {
  return useSyncExternalStore(
    (l) => { load(); ls.add(l); return () => ls.delete(l); },
    () => { load(); return state; },
    () => EMPTY,
  );
}

// Clés : une ressource entière (id) ou un exercice d'une série (id#numéro)
export const itemKey = (id, n) => `${id}#${n}`;

// Part du travail fait sur une matière (cours lus + exercices terminés)
export function subjectProgress(p, resources) {
  let total = 0, done = 0;
  for (const r of resources) {
    if (r.category === 'cours' && r.content) { total++; if (p.read[r.id]) done++; }
    if (r.category === 'exercices' && !r.file) { total++; if (p.done[r.id]) done++; }
    if (r.category === 'exercices' && r.items) { r.items.forEach((_, i) => { total++; if (p.done[itemKey(r.id, i + 1)]) done++; }); }
  }
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}
