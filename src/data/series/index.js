// Séries d'exercices des formateurs, retranscrites pour être lues directement dans DEVHUB.
// Chaque série : { category:'exercices', type:'serie', chapter, level, minutes, title, description, note?, file (document d'origine), items:[{ title?, text, solution?:{ lang?, code?, explain? } }] }
// Dans `text`, un bloc ```lang … ``` est affiché comme du code.
import * as algo1 from './algorithmique-1.js';
import * as algo2 from './algorithmique-2.js';
import * as algo3 from './algorithmique-3.js';
import * as algo4 from './algorithmique-4.js';
import * as algo5 from './algorithmique-5.js';
import * as algo6 from './algorithmique-6.js';
import * as py1 from './python-1.js';
import * as py2 from './python-2.js';
import pyTrace from './python-trace.js';
import * as metier from './metier.js';
import corrections from './corrections.js';

// Ajoute les corrigés DEVHUB aux exercices qui n’en avaient pas, sans toucher aux fichiers des séries.
const TOUS = 'Tous les exercices ont une correction proposée par DEVHUB, vérifiée en l’exécutant avec les exemples de l’énoncé.';
const PARTIEL = /\s*(Correction proposée par DEVHUB, à vérifier avec votre formateur\.|Les exercices [\d, et]+ ont une correction proposée par DEVHUB\.|Corrections?( Python)? proposées? par DEVHUB pour [^.]*\.)/;
function corrige(key, s) {
  const add = corrections[key];
  if (!add) return s;
  const items = s.items.map((it, i) => (!it.solution && add[i] ? { ...it, solution: add[i] } : it));
  const complet = items.every((it) => it.solution);
  let note = s.note || '';
  if (complet) note = PARTIEL.test(note) ? note.replace(PARTIEL, ' ' + TOUS).trim() : (note ? note + ' ' + TOUS : TOUS);
  return { ...s, items, note };
}
const c = (mod, file) => Object.fromEntries(Object.entries(mod).map(([k, v]) => [k, v && v.items ? corrige(`${file}:${k}`, v) : v]));
const A1 = c(algo1, 'algorithmique-1'), A2 = c(algo2, 'algorithmique-2'), A3 = c(algo3, 'algorithmique-3'), A4 = c(algo4, 'algorithmique-4');
const A5 = c(algo5, 'algorithmique-5'), A6 = c(algo6, 'algorithmique-6'), P1 = c(py1, 'python-1'), P2 = c(py2, 'python-2');

export default {
  algorithmique: [A1.affectation, A1.logique, A2.imbrique, A2.examCandidature, A3.tantque, A3.nvBoucle, A4.tableaux, A4.fonctionsTableaux,
    A5.repetitives1, A5.repetitives2, A5.sablier, A5.pour, A5.b12, A5.efm2425, A5.efm2223, A5.etudiants, A5.ctrl1,
    A6.conditions, A6.fonctions, A6.portee],
  python: [P1.bases, P1.boucles, pyTrace, P1.chaines, P2.tableauxPython],
  'metier-formation': [metier.sujets],
};
