import { useEffect, useMemo, useState } from 'react';
import { PencilRuler, SearchX, Clock, Lock, CircleCheck, Upload, Code2, ArrowRight, Shuffle, FileText, FolderOpen, ExternalLink, ListChecks } from 'lucide-react';
import { LEVELS, EXERCICE_TYPES } from '../../data/resourceTypes.js';
import { resourcesOf } from '../../data/resources.js';
import { chaptersOf } from '../../data/subjects.js';
import { useProgress, itemKey } from '../../lib/progress.js';
import { takePendingOpen, setPendingOpen } from '../../lib/search.js';
import { navigate, to } from '../../lib/router.js';
import { EmptyState, Badge } from '../ui/index.jsx';
import ChapterNav from './ChapterNav.jsx';
import ExerciseModal from './ExerciseModal.jsx';

const hasCorrection = (e) => Boolean(e.solution || e.correction || e.items?.some((i) => i.solution));
const isDocument = (e) => Boolean(e.file && !e.items);

// Série ou TP disponible uniquement sous forme de document original.
function DocumentRow({ ex }) {
  const lv = LEVELS[ex.level];
  const folder = ex.file.url.includes('/folders/');
  return (
    <div className="ex-doc">
      <span className="ex-doc-icon">{folder ? <FolderOpen /> : <FileText />}</span>
      <div className="ex-doc-body">
        <span className="tiny faint" style={{ fontWeight: 600 }}>{EXERCICE_TYPES[ex.type].label} · {ex.file.format}{ex.file.pages ? ` · ${ex.file.pages} p.` : ''}</span>
        <b>{ex.title}</b>
        <span className="muted small">{ex.description}</span>
        <span className="row wrap" style={{ gap: 6, marginTop: 4 }}>
          <Badge color={lv.color}>{lv.label}</Badge>
          {ex.correction ? <Badge variant="ok"><CircleCheck />Corrigé</Badge> : <Badge variant="plain"><Lock />Sans correction</Badge>}
          {ex.credit && <span className="tiny faint">Proposé par {ex.credit}</span>}
        </span>
      </div>
      <div className="ex-doc-actions">
        <a className="btn btn-sm" href={ex.file.url} target="_blank" rel="noopener noreferrer"><ExternalLink />Énoncé</a>
        {ex.correction && <a className="btn btn-ghost btn-sm" href={ex.correction.url} target="_blank" rel="noopener noreferrer">Corrigé</a>}
      </div>
    </div>
  );
}

function ExerciseCard({ ex, onOpen }) {
  const lv = LEVELS[ex.level];
  const p = useProgress();
  const done = ex.items ? ex.items.filter((_, i) => p.done[itemKey(ex.id, i + 1)]).length : (p.done[ex.id] ? 1 : 0);
  const total = ex.items ? ex.items.length : 1;
  return (
    <button className={'card card-link ex-card' + (done === total ? ' is-done' : '')} onClick={() => onOpen(ex)}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span className="level" style={{ '--c': lv.color }}>
          <span className="level-bars" aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} className={n <= lv.rank ? 'on' : ''} />)}</span>{lv.label}
        </span>
        {done > 0
          ? <span className="tiny row done-mark" style={{ gap: 4 }}><CircleCheck width={14} height={14} />{ex.items ? `${done}/${total} faits` : 'Terminé'}</span>
          : <span className="tiny faint row" style={{ gap: 4 }}><Clock width={13} height={13} />{ex.minutes ? `${ex.minutes} min` : ''}</span>}
      </div>
      {ex.items && done > 0 && <div className="bar" aria-hidden="true"><span style={{ width: `${Math.round((done / total) * 100)}%`, background: "var(--success)" }} /></div>}
      <div>
        <span className="tiny faint" style={{ fontWeight: 600 }}>{ex.items ? <><ListChecks width={13} height={13} style={{ verticalAlign: -2 }} /> Série · {ex.items.length} exercices</> : EXERCICE_TYPES[ex.type].label}</span>
        <b className="ex-title">{ex.title}</b>
      </div>
      <p className="muted small clamp-2">{ex.description}</p>
      <div className="row" style={{ marginTop: 'auto', justifyContent: 'space-between' }}>
        {ex.items
          ? (ex.items.some((i) => i.solution) ? <Badge variant="ok"><CircleCheck />{ex.items.filter((i) => i.solution).length === ex.items.length ? 'Corrigée' : 'Partiellement corrigée'}</Badge> : <Badge variant="plain"><Lock />Sans correction</Badge>)
          : ex.solution ? <Badge variant="ok"><CircleCheck />Corrigé</Badge> : <Badge variant="plain"><Lock />Sans correction</Badge>}
        <span className="ex-open">Ouvrir <ArrowRight /></span>
      </div>
    </button>
  );
}

export default function ExercicesSection({ subject: s }) {
  const all = useMemo(() => resourcesOf(s.slug, 'exercices'), [s.slug]);
  const [chapter, setChapter] = useState(null);
  const [level, setLevel] = useState('all');
  const [type, setType] = useState('all');
  const [corrected, setCorrected] = useState(false);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const id = takePendingOpen('exercise');
    if (id) { const e = all.find((x) => x.id === id); if (e && isDocument(e)) setChapter(e.chapter); else setOpen(e || null); }
    const ch = takePendingOpen('exerciseChapter');
    if (ch) setChapter(ch);
  }, [all]);

  const list = useMemo(() => all
    .filter((e) => (!chapter || e.chapter === chapter) && (level === 'all' || e.level === level) && (type === 'all' || e.type === type) && (!corrected || hasCorrection(e)))
    .sort((a, b) => LEVELS[a.level].rank - LEVELS[b.level].rank), [all, chapter, level, type, corrected]);

  const chapters = chaptersOf(s, all);
  const counts = Object.fromEntries(chapters.map((c) => [c.id, all.filter((e) => e.chapter === c.id).length]));
  const types = Object.keys(EXERCICE_TYPES).filter((t) => all.some((e) => e.type === t));
  const reset = () => { setChapter(null); setLevel('all'); setType('all'); setCorrected(false); };
  const propose = () => { setPendingOpen({ contactSubject: `Proposition d’exercices — ${s.name}` }); navigate('contact'); };
  const editor = ['html-css', 'javascript'].includes(s.slug);

  if (!all.length) {
    return <EmptyState icon={PencilRuler} title="Pas encore d’exercices" actions={<button className="btn btn-primary" onClick={propose}><Upload />Proposer des exercices</button>}>Les exercices de {s.name} seront ajoutés prochainement.</EmptyState>;
  }

  return (
    <div className="section-layout">
      <ChapterNav title="Par chapitre" chapters={chapters} counts={counts} active={chapter} onSelect={setChapter} allLabel="Tous les chapitres" />
      <div style={{ minWidth: 0 }}>
        {editor && (
          <a href={to('#editeur')} className="editor-promo">
            <span className="tile tile-solid" style={{ '--c': '#0f172e', '--s': '44px' }}><Code2 /></span>
            <span style={{ flex: 1, minWidth: 0 }}><b>Éditeur HTML/CSS/JS</b><small>Testez votre HTML, CSS et JavaScript directement dans le navigateur, avec aperçu en direct.</small></span>
            <ArrowRight className="hide-sm" />
          </a>
        )}
        <div className="toolbar">
          <div className="chips" role="group" aria-label="Niveau">
            <button className={'chip' + (level === 'all' ? ' on' : '')} onClick={() => setLevel('all')} aria-pressed={level === 'all'}>Tous niveaux</button>
            {Object.entries(LEVELS).map(([id, l]) => (
              <button key={id} className={'chip' + (level === id ? ' on' : '')} onClick={() => setLevel(id)} aria-pressed={level === id}>{l.label} <span className="n">{all.filter((e) => e.level === id).length}</span></button>
            ))}
          </div>
          <span className="spacer" />
          {types.length > 1 && (
            <select className="input select" style={{ width: 'auto' }} value={type} onChange={(e) => setType(e.target.value)} aria-label="Type d’exercice">
              <option value="all">Tous les types</option>
              {types.map((t) => <option key={t} value={t}>{EXERCICE_TYPES[t].plural}</option>)}
            </select>
          )}
        </div>
        <div className="toolbar" style={{ marginTop: -6 }}>
          <label className="toggle"><input type="checkbox" checked={corrected} onChange={(e) => setCorrected(e.target.checked)} /><span className="toggle-ui" aria-hidden="true" />Avec correction uniquement</label>
          <span className="spacer" />
          <button className="btn btn-sm" disabled={!list.some((e) => !isDocument(e))} onClick={() => { const pool = list.filter((e) => !isDocument(e)); setOpen(pool[Math.floor(Math.random() * pool.length)]); }}><Shuffle />Exercice au hasard</button>
        </div>

        {list.length === 0 ? (
          <EmptyState icon={SearchX} title="Aucun exercice ne correspond" actions={<button className="btn" onClick={reset}>Réinitialiser les filtres</button>}>Essayez un autre chapitre ou un autre niveau.</EmptyState>
        ) : (
          chapters.map((c) => {
            const items = list.filter((e) => e.chapter === c.id);
            if (!items.length) return null;
            const cards = items.filter((e) => !isDocument(e));
            const docs = items.filter(isDocument);
            return (
              <section key={c.id} className="chapter">
                <header className="chapter-head"><span className="chapter-num">{c.module ? `Module ${s.module || 'complet'}` : `Chapitre ${c.num}`}</span><h3>{c.title}</h3></header>
                {cards.length > 0 && <div className="ex-grid">{cards.map((e) => <ExerciseCard key={e.id} ex={e} onOpen={setOpen} />)}</div>}
                {docs.length > 0 && (
                  <div className="ex-docs">
                    <div className="ex-docs-title">Séries et TP à ouvrir · documents originaux</div>
                    {docs.map((e) => <DocumentRow key={e.id} ex={e} />)}
                  </div>
                )}
              </section>
            );
          })
        )}
      </div>
      {open && <ExerciseModal ex={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
