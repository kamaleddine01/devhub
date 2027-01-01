import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, CornerDownLeft, SearchX, ArrowRight } from 'lucide-react';
import { search, setPendingOpen } from '../../lib/search.js';
import { navigate, href } from '../../lib/router.js';
import { Tile, EmptyState } from '../ui/index.jsx';
import { SUBJECTS } from '../../data/subjects.js';

const SUGGESTIONS = ['Boucles', 'Flexbox', 'Jointures', 'Formulaire', 'EFM', 'Héritage'];

function Highlight({ text, q }) {
  const w = q.trim().split(/\s+/)[0];
  if (!w) return text;
  const i = text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').indexOf(w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''));
  if (i < 0) return text;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + w.length)}</mark>{text.slice(i + w.length)}</>;
}

export default function SearchDialog({ onClose }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const results = useMemo(() => {
    if (q.trim()) return search(q);
    return SUBJECTS.slice(0, 7).map((s) => ({ id: 's-' + s.slug, group: 'Matières principales', title: s.name, sub: s.tagline, icon: s.icon, color: s.color, to: href.subject(s.slug) }));
  }, [q]);

  useEffect(() => {
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);
  useEffect(() => setSel(0), [q]);
  useEffect(() => { listRef.current?.querySelector('.palette-item.on')?.scrollIntoView({ block: 'nearest' }); }, [sel]);

  const go = (it) => {
    if (!it) return;
    if (it.open) setPendingOpen(it.open);
    onClose();
    navigate(it.to);
  };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); go(results[sel]); }
    else if (e.key === 'Escape') onClose();
  };

  let lastGroup = null;
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Recherche">
        <div className="palette-input">
          <Search />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Rechercher une matière, un chapitre, un cours, un exercice…"
            aria-label="Rechercher" role="combobox" aria-expanded="true" aria-controls="palette-list" autoComplete="off" />
          <span className="kbd">Échap</span>
        </div>
        <div className="palette-list" id="palette-list" ref={listRef} role="listbox">
          {results.length === 0 && (
            <div style={{ padding: 8 }}>
              <EmptyState icon={SearchX} title={`Aucun résultat pour « ${q} »`}
                actions={SUGGESTIONS.map((s) => <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>)}>
                Vérifiez l’orthographe ou essayez un de ces mots-clés.
              </EmptyState>
            </div>
          )}
          {results.map((it, i) => {
            const head = it.group !== lastGroup ? <div className="palette-group" key={'g' + it.group}>{it.group}</div> : null;
            lastGroup = it.group;
            return [
              head,
              <button key={it.id} role="option" aria-selected={i === sel} className={'palette-item' + (i === sel ? ' on' : '')} onMouseMove={() => setSel(i)} onClick={() => go(it)}>
                <Tile icon={it.icon} color={it.color || '#5e6a85'} size={36} />
                <span style={{ minWidth: 0 }}>
                  <b><Highlight text={it.title} q={q} /></b>
                  <small>{it.sub}</small>
                </span>
                <ArrowRight className="go" />
              </button>,
            ];
          })}
        </div>
        <div className="palette-foot">
          <span><span className="kbd">↑</span><span className="kbd">↓</span> naviguer</span>
          <span><span className="kbd"><CornerDownLeft width={12} height={12} /></span> ouvrir</span>
          <span style={{ marginLeft: 'auto' }}>{q.trim() ? `${results.length} résultat${results.length > 1 ? 's' : ''}` : 'Matières, chapitres, cours, exercices, examens'}</span>
        </div>
      </div>
    </div>
  );
}
