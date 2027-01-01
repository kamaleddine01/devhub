import { useEffect, useState } from 'react';
import { ChevronDown, Search, Menu, X, ArrowRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../lib/theme.js';
import { CATEGORIES, subjectsOf } from '../../data/subjects.js';
import { href, to } from '../../lib/router.js';
import { Tile } from '../ui/index.jsx';
import Logo from './Logo.jsx';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export default function Navbar({ route, onSearch }) {
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [acc, setAcc] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, toggleTheme] = useTheme();

  useEffect(() => { setMega(false); setMobile(false); }, [route.key]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!mega && !mobile) return;
    const onKey = (e) => { if (e.key === 'Escape') { setMega(false); setMobile(false); } };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = mobile ? 'hidden' : '';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [mega, mobile]);

  const is = (p) => route.page === p;
  const onSubjects = is('matieres') || is('matiere') || is('doc') || is('qcm');

  return (
    <header className={'nav' + (scrolled || mega || mobile ? ' scrolled' : '')}>
      <div className="container nav-inner">
        <Logo />
        <nav className="nav-links" aria-label="Navigation principale">
          <a href={to('#accueil')} className={'nav-link' + (is('accueil') ? ' on' : '')} aria-current={is('accueil') ? 'page' : undefined}>Accueil</a>
          <button className={'nav-link' + (onSubjects ? ' on' : '')} aria-expanded={mega} aria-controls="mega-menu" onClick={() => setMega((v) => !v)}>
            Matières <ChevronDown />
          </button>
          <a href={to('#a-propos')} className={'nav-link' + (is('a-propos') ? ' on' : '')} aria-current={is('a-propos') ? 'page' : undefined}>À propos</a>
          <a href={to('#contact')} className={'nav-link' + (is('contact') ? ' on' : '')} aria-current={is('contact') ? 'page' : undefined}>Contact</a>
        </nav>
        <div className="nav-right">
          <button className="nav-search" onClick={onSearch} aria-label="Rechercher">
            <Search /><span className="label">Rechercher<span className="label-long"> une matière, un cours…</span></span><span className="kbd">{isMac ? '⌘' : 'Ctrl'} K</span>
          </button>
          <button className="theme-btn" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'} title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}>
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <a href={to('#matieres')} className="btn btn-primary nav-cta hide-md">Explorer</a>
          <button className="btn btn-ghost btn-icon nav-burger" onClick={() => setMobile((v) => !v)} aria-label={mobile ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={mobile}>
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mega && (
        <div className="mega" id="mega-menu">
          <div className="mega-scrim" onClick={() => setMega(false)} />
          <div className="container mega-grid">
            {CATEGORIES.map((c) => (
              <div className="mega-cat" key={c.id}>
                <h4 style={{ '--c': c.color }}><span className="dot" />{c.title}</h4>
                <ul>
                  {subjectsOf(c.id).map((s) => (
                    <li key={s.slug}><a className="mega-item" href={href.subject(s.slug)}><Tile icon={s.icon} color={s.color} size={32} />{s.name}</a></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="mega-aside">
              <b>14 matières, une même organisation</b>
              <p>Chaque matière propose ses cours et documentations, ses exercices corrigés et ses examens.</p>
              <a className="link" href={to('#matieres')}>Voir toutes les matières <ArrowRight /></a>
            </div>
          </div>
        </div>
      )}

      {mobile && (
        <div className="mobile-menu" role="dialog" aria-label="Menu">
          <a href={to('#accueil')}>Accueil</a>
          <div className="mobile-acc">
            <button aria-expanded={acc} onClick={() => setAcc((v) => !v)}>Matières <ChevronDown /></button>
            {acc && (
              <div className="mobile-acc-body">
                {CATEGORIES.map((c) => (
                  <div key={c.id}>
                    <h5>{c.title}</h5>
                    {subjectsOf(c.id).map((s) => <a key={s.slug} className="mega-item" href={href.subject(s.slug)}><Tile icon={s.icon} color={s.color} size={32} />{s.name}</a>)}
                  </div>
                ))}
                <a className="link" href={to('#matieres')}>Toutes les matières <ArrowRight /></a>
              </div>
            )}
          </div>
          <a href={to('#a-propos')}>À propos</a>
          <a href={to('#contact')}>Contact</a>
          <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 24 }} onClick={() => { setMobile(false); onSearch(); }}><Search />Rechercher</button>
        </div>
      )}
    </header>
  );
}
