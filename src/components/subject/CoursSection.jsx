import { useEffect, useMemo, useState } from 'react';
import { FlashcardsButton } from './Flashcards.jsx';
import { Search, X, SearchX, BookMarked, Upload } from 'lucide-react';
import { COURS_KINDS } from '../../data/resourceTypes.js';
import { chaptersOf } from '../../data/subjects.js';
import { resourcesOf, isAvailable } from '../../data/resources.js';
import { norm, takePendingOpen, setPendingOpen } from '../../lib/search.js';
import { navigate } from '../../lib/router.js';
import { EmptyState, Icon } from '../ui/index.jsx';
import ResourceRow from './ResourceRow.jsx';
import ChapterNav from './ChapterNav.jsx';

const scrollToChapter = (id) => document.getElementById('chapitre-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export default function CoursSection({ subject: s }) {
  const all = useMemo(() => resourcesOf(s.slug, 'cours'), [s.slug]);
  const [q, setQ] = useState('');
  const [kind, setKind] = useState('all');
  const [onlyAvail, setOnlyAvail] = useState(false);

  useEffect(() => {
    const ch = takePendingOpen('chapter');
    if (ch) setTimeout(() => scrollToChapter(ch), 60);
  }, []);

  const list = useMemo(() => {
    const nq = norm(q);
    return all.filter((r) => (kind === 'all' || r.kind === kind) && (!onlyAvail || isAvailable(r)) && (!nq || norm(r.title + ' ' + r.description).includes(nq)));
  }, [all, q, kind, onlyAvail]);

  const kinds = Object.keys(COURS_KINDS).filter((k) => all.some((r) => r.kind === k));
  const chapters = chaptersOf(s, all);
  const counts = Object.fromEntries(chapters.map((c) => [c.id, list.filter((r) => r.chapter === c.id).length]));
  const reset = () => { setQ(''); setKind('all'); setOnlyAvail(false); };
  const propose = () => { setPendingOpen({ contactSubject: `Proposition de document — ${s.name}` }); navigate('contact'); };

  if (!all.length) {
    return <EmptyState icon={BookMarked} title="Les cours arrivent bientôt" actions={<button className="btn btn-primary" onClick={propose}><Upload />Proposer un document</button>}>Aucun cours n’a encore été ajouté pour {s.name}. Vous avez un support de cours ? Envoyez-le pour en faire profiter tout le monde.</EmptyState>;
  }

  return (
    <div className="section-layout">
      <ChapterNav chapters={chapters} counts={counts} onSelect={(id) => id && scrollToChapter(id)} />
      <div style={{ minWidth: 0 }}>
        <div className="toolbar">
          <div className="search-box" style={{ flex: '1 1 260px' }}>
            <Search />
            <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Rechercher dans les cours de ${s.name}…`} aria-label="Rechercher dans les cours" />
            {q && <button className="btn btn-ghost btn-icon btn-sm clear" onClick={() => setQ('')} aria-label="Effacer la recherche"><X /></button>}
          </div>
          <label className="toggle"><input type="checkbox" checked={onlyAvail} onChange={(e) => setOnlyAvail(e.target.checked)} /><span className="toggle-ui" aria-hidden="true" />Disponibles uniquement</label>
        </div>
        <div className="chips" role="group" aria-label="Type de ressource" style={{ marginBottom: 22 }}>
          <button className={'chip' + (kind === 'all' ? ' on' : '')} onClick={() => setKind('all')} aria-pressed={kind === 'all'}>Tout <span className="n">{all.length}</span></button>
          {kinds.map((k) => (
            <button key={k} className={'chip' + (kind === k ? ' on' : '')} onClick={() => setKind(k)} aria-pressed={kind === k}>
              <Icon name={COURS_KINDS[k].icon} />{COURS_KINDS[k].plural} <span className="n">{all.filter((r) => r.kind === k).length}</span>
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <EmptyState icon={SearchX} title="Aucun cours ne correspond" actions={<button className="btn" onClick={reset}>Réinitialiser les filtres</button>}>Modifiez votre recherche ou retirez un filtre.</EmptyState>
        ) : (
          chapters.map((c) => {
            const items = list.filter((r) => r.chapter === c.id);
            if (!items.length) return null;
            return (
              <section key={c.id} id={'chapitre-' + c.id} className="chapter" aria-labelledby={'chapitre-titre-' + c.id}>
                <header className="chapter-head">
                  <span className="chapter-num">{c.module ? `Module ${s.module || 'complet'}` : `Chapitre ${c.num}`}</span>
                  <h3 id={'chapitre-titre-' + c.id}>{c.title}</h3>
                </header>
                <div className="res-list">{items.map((r) => <ResourceRow key={r.id} r={r} />)}</div>
              </section>
            );
          })
        )}

        {s.definitions?.length > 0 && !q && kind === 'all' && (
          <section className="glossary" aria-labelledby="glossaire">
            <div className="row wrap" style={{ justifyContent: 'space-between', gap: 10 }}><h3 id="glossaire">Définitions importantes</h3><FlashcardsButton slug={s.slug} className="btn btn-sm" /></div>
            <dl className="glossary-grid">
              {s.definitions.map(([t, d]) => (
                <div key={t} className="glossary-item"><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </div>
  );
}
