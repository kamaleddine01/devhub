import { useState } from 'react';
import { Lightbulb, Eye, EyeOff, Lock, Clock, MessageSquareText, ExternalLink, CircleCheck } from 'lucide-react';
import { LEVELS, EXERCICE_TYPES } from '../../data/resourceTypes.js';
import { getSubject, chaptersOf } from '../../data/subjects.js';
import { resourcesOf } from '../../data/resources.js';
import { Badge, CodeBlock, Modal, SubjectTile } from '../ui/index.jsx';
import { useProgress, toggleDone, itemKey } from '../../lib/progress.js';

export default function ExerciseModal({ ex, onClose }) {
  const [hints, setHints] = useState(0);
  const [showSol, setShowSol] = useState(false);
  const [draft, setDraft] = useState('');
  const s = getSubject(ex.subject);
  const ch = chaptersOf(s, resourcesOf(s.slug)).find((c) => c.id === ex.chapter);
  const lv = LEVELS[ex.level];
  if (ex.items) return <SeriesModal ex={ex} s={s} ch={ch} lv={lv} onClose={onClose} />;

  return (
    <Modal wide onClose={onClose} icon={<SubjectTile slug={ex.subject} size={44} />}
      title={<>
        <span className="tiny faint" style={{ fontWeight: 600 }}>{s.name}{ch ? (ch.module ? ` · ${ch.title}` : ` · Chapitre ${ch.num} — ${ch.title}`) : ''}</span>
        <h3 id="modal-title" style={{ fontSize: 22, marginTop: 4 }}>{ex.title}</h3>
        <div className="row wrap" style={{ gap: 6, marginTop: 10 }}>
          <Badge color={lv.color}>{lv.label}</Badge>
          <Badge variant="plain">{EXERCICE_TYPES[ex.type].label}</Badge>
          {ex.minutes && <Badge variant="plain"><Clock />{ex.minutes} min</Badge>}
          {ex.solution ? <Badge variant="ok">Corrigé disponible</Badge> : <Badge variant="plain"><Lock />Sans correction</Badge>}
        </div>
      </>}
      footer={<><DoneButton id={ex.id} /><button className="btn" onClick={onClose}>Fermer</button></>}>
      <div className="stack" style={{ gap: 22 }}>
        <section>
          <div className="ex-label">Énoncé</div>
          <p className="ex-statement">{ex.description}</p>
        </section>
        <section>
          <label className="ex-label" htmlFor={'draft-' + ex.id}>Votre brouillon <span className="faint" style={{ fontWeight: 500 }}>(non enregistré)</span></label>
          <textarea id={'draft-' + ex.id} className="input code-input" rows={5} spellCheck={false} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Écrivez votre solution ici avant de regarder la correction…" />
        </section>
        {ex.hints?.length > 0 && (
          <section>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="ex-label" style={{ margin: 0 }}>Indices <span className="faint">{hints}/{ex.hints.length}</span></div>
              {hints < ex.hints.length && <button className="btn btn-sm" onClick={() => setHints((h) => h + 1)}><Lightbulb />{hints ? 'Indice suivant' : 'Afficher un indice'}</button>}
            </div>
            {hints > 0 && <div className="stack" style={{ gap: 8, marginTop: 10 }}>{ex.hints.slice(0, hints).map((h, i) => <div key={i} className="hint"><Lightbulb />{h}</div>)}</div>}
          </section>
        )}
        <section>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div className="ex-label" style={{ margin: 0 }}>Correction détaillée</div>
            {ex.solution && <button className="btn btn-sm" onClick={() => setShowSol((v) => !v)}>{showSol ? <EyeOff /> : <Eye />}{showSol ? 'Masquer' : 'Voir la correction'}</button>}
          </div>
          {!ex.solution && <div className="hint hint-muted" style={{ marginTop: 10 }}><Lock />Exercice sans correction : comparez votre solution avec celle d’un camarade ou présentez-la à votre formateur.</div>}
          {ex.solution && showSol && (
            <div className="stack" style={{ marginTop: 10 }}>
              <CodeBlock code={ex.solution.code} lang={ex.solution.lang} />
              <div className="hint hint-info"><MessageSquareText />{ex.solution.explain}</div>
            </div>
          )}
          {ex.solution && !showSol && <p className="tiny faint" style={{ marginTop: 8 }}>Essayez d’abord par vous-même : la correction est plus utile après un vrai essai.</p>}
        </section>
      </div>
    </Modal>
  );
}

function DoneButton({ id, small }) {
  const p = useProgress();
  const on = Boolean(p.done[id]);
  return (
    <button className={'btn' + (small ? ' btn-sm' : '') + (on ? ' btn-done' : ' btn-ghost')} onClick={() => toggleDone(id)} aria-pressed={on}>
      <CircleCheck />{on ? 'Terminé' : small ? 'Fait' : 'Marquer comme terminé'}
    </button>
  );
}

// Énoncé d'une série : texte multi-lignes, avec blocs de code éventuels (```lang … ```).
function ItemText({ text }) {
  const parts = text.split(/```(\w*)\n([\s\S]*?)```/);
  const out = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i].trim()) out.push(<p key={i} className="series-text">{parts[i].trim()}</p>);
    if (parts[i + 2] !== undefined) out.push(<CodeBlock key={i + 'c'} code={parts[i + 2].replace(/\n$/, '')} lang={parts[i + 1] || 'algo'} />);
  }
  return out;
}

function SeriesItem({ item, n, rtl, exId }) {
  const [show, setShow] = useState(false);
  return (
    <li className="series-item" id={'item-' + n}>
      <div className="series-head">
        <span className="series-n">{n}</span>
        <b>{item.title || `Exercice ${n}`}</b>
        <DoneButton id={itemKey(exId, n)} small />
        {item.solution && <button className="btn btn-sm btn-ghost" onClick={() => setShow((v) => !v)} aria-expanded={show}>{show ? <EyeOff /> : <Eye />}{show ? 'Masquer' : 'Correction'}</button>}
      </div>
      <div className="series-body" dir={rtl ? 'rtl' : undefined}><ItemText text={item.text} /></div>
      {item.solution && show && (
        <div className="stack" style={{ marginTop: 10 }}>
          {item.solution.code && <CodeBlock code={item.solution.code} lang={item.solution.lang} />}
          {item.solution.explain && <div className="hint hint-info"><MessageSquareText />{item.solution.explain}</div>}
        </div>
      )}
    </li>
  );
}

function SeriesModal({ ex, s, ch, lv, onClose }) {
  const solved = ex.items.filter((i) => i.solution).length;
  const p = useProgress();
  const doneCount = ex.items.filter((_, i) => p.done[itemKey(ex.id, i + 1)]).length;
  return (
    <Modal wide onClose={onClose} icon={<SubjectTile slug={ex.subject} size={44} />}
      title={<>
        <span className="tiny faint" style={{ fontWeight: 600 }}>{s.name}{ch ? (ch.module ? ` · ${ch.title}` : ` · Chapitre ${ch.num} — ${ch.title}`) : ''}</span>
        <h3 id="modal-title" style={{ fontSize: 22, marginTop: 4 }}>{ex.title}</h3>
        <div className="row wrap" style={{ gap: 6, marginTop: 10 }}>
          <Badge color={lv.color}>{lv.label}</Badge>
          <Badge variant="plain">{ex.items.length} exercices</Badge>
          {doneCount > 0 && <Badge variant="ok"><CircleCheck />{doneCount}/{ex.items.length} faits</Badge>}
          {solved ? <Badge variant="ok"><CircleCheck />{solved === ex.items.length ? 'Tous corrigés' : `${solved} corrigé${solved > 1 ? 's' : ''}`}</Badge> : <Badge variant="plain"><Lock />Sans correction</Badge>}
        </div>
      </>}
      footer={<>
        {ex.file && <a className="btn btn-ghost" href={ex.file.url} target="_blank" rel="noopener noreferrer"><ExternalLink />Document d’origine</a>}
        <button className="btn" onClick={onClose}>Fermer</button>
      </>}>
      <div className="stack" style={{ gap: 14 }}>
        <p className="muted">{ex.description}</p>
        {ex.note && <div className="hint hint-info"><MessageSquareText />{ex.note}</div>}
        <ol className="series-list">{ex.items.map((it, i) => <SeriesItem key={i} item={it} n={i + 1} rtl={ex.rtl} exId={ex.id} />)}</ol>
      </div>
    </Modal>
  );
}
