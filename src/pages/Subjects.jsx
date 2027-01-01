import { useMemo, useState } from 'react';
import { Search, X, SearchX } from 'lucide-react';
import { CATEGORIES, SUBJECTS } from '../data/subjects.js';
import { norm } from '../lib/search.js';
import { navigate, href } from '../lib/router.js';
import { EmptyState } from '../components/ui/index.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import CategoryBlock from '../components/home/CategoryBlock.jsx';
import SubjectCard from '../components/home/SubjectCard.jsx';

export default function Subjects({ category }) {
  const current = CATEGORIES.some((c) => c.id === category) ? category : 'toutes';
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    const nq = norm(q);
    return nq ? SUBJECTS.filter((s) => norm(`${s.name} ${s.tagline} ${s.description} ${s.chapters.map((c) => c.title).join(' ')}`).includes(nq)) : [];
  }, [q]);
  const cats = current === 'toutes' ? CATEGORIES : CATEGORIES.filter((c) => c.id === current);
  const catTitle = CATEGORIES.find((c) => c.id === current)?.title;

  return (
    <div className="page">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Accueil', href: '#accueil' }, { label: 'Matières', href: '#matieres' }, ...(catTitle ? [{ label: catTitle }] : [])]} />
          <h1>{catTitle || 'Toutes les matières'}</h1>
          <p className="page-hero-lead">Chaque matière suit la même organisation : cours et documentations, applications et exercices, examens et EFM.</p>
          <div className="page-hero-tools">
            <div className="search-box" style={{ flex: '1 1 320px', maxWidth: 480 }}>
              <Search />
              <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrer : Python, boucles, SQL, anglais…" aria-label="Filtrer les matières" />
              {q && <button className="btn btn-ghost btn-icon btn-sm clear" onClick={() => setQ('')} aria-label="Effacer"><X /></button>}
            </div>
            <div className="chips" role="group" aria-label="Catégorie">
              <button className={'chip' + (current === 'toutes' ? ' on' : '')} onClick={() => navigate('matieres')} aria-pressed={current === 'toutes'}>Toutes <span className="n">{SUBJECTS.length}</span></button>
              {CATEGORIES.map((c) => (
                <button key={c.id} className={'chip' + (current === c.id ? ' on' : '')} onClick={() => navigate(href.category(c.id))} aria-pressed={current === c.id}>
                  {c.title} <span className="n">{SUBJECTS.filter((s) => s.category === c.id).length}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      <section className="container" style={{ padding: '40px clamp(18px, 4vw, 40px) 96px' }}>
        {q ? (
          results.length ? (
            <>
              <p className="muted small" style={{ marginBottom: 16 }}>{results.length} matière{results.length > 1 ? 's' : ''} pour « {q} »</p>
              <div className="subject-grid">{results.map((s) => <SubjectCard key={s.slug} subject={s} />)}</div>
            </>
          ) : (
            <EmptyState icon={SearchX} title="Aucune matière trouvée" actions={<button className="btn" onClick={() => setQ('')}>Afficher toutes les matières</button>}>Essayez un autre mot, ou utilisez la recherche globale pour chercher dans les cours.</EmptyState>
          )
        ) : (
          <div className="cat-list">{cats.map((c) => <CategoryBlock key={c.id} category={c} headingLevel="h2" />)}</div>
        )}
      </section>
    </div>
  );
}
