import { useCallback, useEffect, useState } from 'react';
import { useRoute } from './lib/router.js';
import { getSubject } from './data/subjects.js';
import { getResource } from './data/resources.js';
import { SECTIONS } from './data/resourceTypes.js';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import SearchDialog from './components/layout/SearchDialog.jsx';
import { Toasts } from './components/ui/index.jsx';
import Home from './pages/Home.jsx';
import Subjects from './pages/Subjects.jsx';
import Subject from './pages/Subject.jsx';
import Doc from './pages/Doc.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Quiz from './pages/Quiz.jsx';
import Editor from './pages/Editor.jsx';
import NotFound from './pages/NotFound.jsx';

export function titleOf(route) {
  switch (route.page) {
    case 'accueil': return 'DEVHUB — Ressources Développement Digital';
    case 'matieres': return 'Matières · DEVHUB';
    case 'matiere': { const s = getSubject(route.slug); const sec = SECTIONS.find((x) => x.id === route.section); return s ? `${s.name} — ${sec?.short || 'Cours'} · DEVHUB` : 'Page introuvable · DEVHUB'; }
    case 'doc': { const r = getResource(route.id); return r ? `${r.title} · DEVHUB` : 'Page introuvable · DEVHUB'; }
    case 'a-propos': return 'À propos · DEVHUB';
    case 'contact': return 'Contact · DEVHUB';
    case 'qcm': { const s = getSubject(route.slug); return s ? `Examen blanc ${s.name} · DEVHUB` : 'Examens blancs · DEVHUB'; }
    case 'editeur': return 'Éditeur HTML/CSS/JS · DEVHUB';
    default: return 'Page introuvable · DEVHUB';
  }
}

export default function App() {
  const route = useRoute();
  const [search, setSearch] = useState(false);

  // Ctrl/⌘ + K et « / » ouvrent la recherche.
  useEffect(() => {
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setSearch((v) => !v); }
      else if (e.key === '/' && !typing) { e.preventDefault(); setSearch(true); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    // Changer de section d'une même matière garde la position sous l'en-tête.
    const keepPos = route.page === 'matiere' && window.__lastSubject === route.slug;
    window.__lastSubject = route.page === 'matiere' ? route.slug : null;
    if (keepPos) {
      const nav = document.querySelector('.section-nav-wrap');
      if (nav && window.scrollY > nav.offsetTop) window.scrollTo({ top: nav.offsetTop - 60 });
    } else window.scrollTo({ top: 0 });
    document.title = titleOf(route);
  }, [route.key]); // eslint-disable-line react-hooks/exhaustive-deps

  const openSearch = useCallback(() => setSearch(true), []);
  const closeSearch = useCallback(() => setSearch(false), []);

  let page;
  switch (route.page) {
    case 'accueil': page = <Home onSearch={openSearch} />; break;
    case 'matieres': page = <Subjects category={route.category} />; break;
    case 'matiere': page = <Subject slug={route.slug} section={route.section} />; break;
    case 'doc': page = <Doc key={route.id} id={route.id} />; break;
    case 'a-propos': page = <About />; break;
    case 'contact': page = <Contact />; break;
    case 'qcm': page = <Quiz key={route.slug || 'all'} slug={route.slug} />; break;
    case 'editeur': page = <Editor />; break;
    default: page = <NotFound />;
  }

  return (
    <div className="site">
      <a href="#contenu" className="skip" onClick={(e) => { e.preventDefault(); document.querySelector('main, .page')?.focus?.(); document.querySelector('.page')?.scrollIntoView(); }}>Aller au contenu</a>
      <Navbar route={route} onSearch={openSearch} />
      <div key={route.page + (route.slug || route.id || route.category || '')}>{page}</div>
      <Footer />
      {search && <SearchDialog onClose={closeSearch} />}
      <Toasts />
    </div>
  );
}
