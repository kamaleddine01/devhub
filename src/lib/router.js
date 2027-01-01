// Routeur sans dépendance, avec deux modes :
//  • « path » (site en ligne, Vercel) : vraies adresses /python, /python/exercices, /doc/python-c3, /qcm/python…
//    Chaque page est aussi pré-générée en HTML (scripts/prerender.mjs) pour Google et les aperçus WhatsApp.
//  • « hash » (aperçu dans Claude, fichier unique) : #matiere-python, #doc-python-c3…
// Dans le code, les liens s'écrivent toujours sous la forme d'un nom de route ('#matiere-python') : to() les convertit.
import { useEffect, useState } from 'react';
import { SUBJECT_ALIASES } from '../data/subjects.js';
const alias = (slug) => SUBJECT_ALIASES[slug] || slug;

export const MODE = import.meta.env.VITE_ROUTER === 'path' ? 'path' : 'hash';
const SECTIONS = ['cours', 'exercices', 'examens'];
const STATIC = ['accueil', 'matieres', 'a-propos', 'contact', 'editeur', 'qcm'];

// Nom de route ('matiere-python-exercices') → objet route
export function parse(hash) {
  const h = decodeURIComponent((hash || '').replace(/^#/, '')) || 'accueil';
  if (h.startsWith('matiere-')) {
    const rest = h.slice(8);
    const sec = SECTIONS.find((s) => rest.endsWith('-' + s));
    return { page: 'matiere', slug: alias(sec ? rest.slice(0, -(sec.length + 1)) : rest), section: sec || 'cours' };
  }
  if (h.startsWith('matieres-')) return { page: 'matieres', category: h.slice(9) };
  if (h.startsWith('doc-')) return { page: 'doc', id: h.slice(4) };
  if (h.startsWith('qcm-')) return { page: 'qcm', slug: alias(h.slice(4)) };
  return { page: STATIC.includes(h) ? h : 'introuvable' };
}

// Nom de route → chemin réel
export function pathOf(hash) {
  const h = (hash || '').replace(/^#/, '') || 'accueil';
  if (h === 'accueil') return '/';
  if (h.startsWith('matiere-')) {
    const r = parse(h);
    return '/' + r.slug + (r.section !== 'cours' ? '/' + r.section : '');
  }
  if (h.startsWith('matieres-')) return '/categorie/' + h.slice(9);
  if (h.startsWith('doc-')) return '/doc/' + h.slice(4);
  if (h.startsWith('qcm-')) return '/qcm/' + parse(h).slug;
  return '/' + h;
}

// Chemin réel → nom de route
export function hashOfPath(pathname) {
  const parts = decodeURIComponent(pathname || '/').replace(/\/index\.html$/, '').split('/').filter(Boolean);
  if (!parts.length) return 'accueil';
  const [a, b, c] = parts;
  if (a === 'categorie' && b) return 'matieres-' + b;
  if (a === 'doc' && b) return 'doc-' + b;
  if (a === 'qcm') return b ? 'qcm-' + b : 'qcm';
  if (STATIC.includes(a) && !b) return a;
  if (!c && (!b || SECTIONS.includes(b))) return 'matiere-' + a + (b && b !== 'cours' ? '-' + b : '');
  return 'introuvable';
}

// Lien à placer dans un href
export const to = (hash) => (MODE === 'path' ? pathOf(hash) : '#' + String(hash).replace(/^#/, ''));

export const href = {
  subject: (slug, section) => to('matiere-' + slug + (section && section !== 'cours' ? '-' + section : '')),
  doc: (id) => to('doc-' + id),
  quiz: (slug) => to('qcm-' + slug),
  category: (id) => to('matieres-' + id),
};

// Route courante (pendant le pré-rendu, la page à générer est fournie par setServerPath)
let serverHash = null;
export const setServerPath = (pathname) => { serverHash = hashOfPath(pathname); };
// Anciens liens partagés (/#matiere-python) → nouvelle adresse ; ancienne matière (/python) → matière fusionnée
if (MODE === 'path' && typeof window !== 'undefined') {
  if (/^#(matiere|matieres|doc|qcm|a-propos|contact|editeur|accueil)\b/.test(location.hash)) history.replaceState(null, '', pathOf(location.hash));
  else { const canon = pathOf(hashOfPath(location.pathname)); if (hashOfPath(location.pathname) !== 'introuvable' && canon !== location.pathname.replace(/\/$/, '') && location.pathname !== '/') history.replaceState(null, '', canon); }
}

function currentHash() {
  if (serverHash !== null) return serverHash;
  if (typeof window === 'undefined') return 'accueil';
  return MODE === 'path' ? hashOfPath(location.pathname) : location.hash.replace(/^#/, '');
}

const EVT = 'devhub:navigate';
export function navigate(target) {
  const t = String(target);
  // Accepte un nom de route ('#doc-x'), un chemin ('/doc/x') ou un href produit par to()
  const hash = t.startsWith('/') ? hashOfPath(t) : t.replace(/^#/, '');
  if (MODE === 'path') {
    const p = pathOf(hash);
    if (location.pathname !== p) history.pushState(null, '', p);
    window.dispatchEvent(new Event(EVT));
  } else if (location.hash === '#' + hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = hash;
}

export function useRoute() {
  const [route, setRoute] = useState(() => ({ ...parse(currentHash()), key: currentHash() }));
  useEffect(() => {
    const on = () => { const h = currentHash(); setRoute({ ...parse(h), key: h + ':' + Date.now() }); };
    if (MODE === 'path') {
      window.addEventListener('popstate', on);
      window.addEventListener(EVT, on);
      // Les liens internes (<a href="/python">) restent dans l'application, sans recharger la page
      const click = (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = e.target.closest?.('a[href]');
        if (!a || a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
        const p = a.getAttribute('href');
        if (!p.startsWith('/') || /\.[a-z0-9]{2,5}$/i.test(p)) return;
        e.preventDefault();
        navigate(p);
      };
      document.addEventListener('click', click);
      return () => { window.removeEventListener('popstate', on); window.removeEventListener(EVT, on); document.removeEventListener('click', click); };
    }
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
