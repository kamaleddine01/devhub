import { useEffect, useState } from 'react';
import { RotateCcw, CircleCheck, CircleX, CircleDot, Clock, ListChecks, Target, ArrowLeft } from 'lucide-react';
import { CodeBlock, Tabs, EmptyState } from '../ui/index.jsx';
import { href } from '../../lib/router.js';
import { getSubject } from '../../data/subjects.js';
import { langFor } from '../ui/highlight.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function ScoreRing({ pct, label, color }) {
  const r = 70, c = 2 * Math.PI * r;
  return (
    <div className="score-ring" style={{ '--c': color }}>
      <svg width="168" height="168" viewBox="0 0 168 168" aria-hidden="true">
        <circle cx="84" cy="84" r={r} fill="none" stroke="#eef0f6" strokeWidth="12" />
        <circle cx="84" cy="84" r={r} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform="rotate(-90 84 84)" />
      </svg>
      <div><b>{label}</b><small>{Math.round(pct)} %</small></div>
    </div>
  );
}
const verdict = (p) => p >= 90 ? ['Excellent !', 'Vous maîtrisez ce sujet. Passez au niveau supérieur ou à une autre matière.']
  : p >= 70 ? ['Très bon travail', 'Quelques points à revoir : consultez les explications ci-dessous.']
  : p >= 50 ? ['C’est un bon début', 'Revoyez les explications puis refaites uniquement vos erreurs.']
  : ['Continuez vos efforts', 'Relisez le cours de la matière puis retentez le QCM.'];

import { recordScore, useProgress } from '../../lib/progress.js';

export default function QuizResults({ session, result, onRestart, onRetryWrong, onNew, wrongCount }) {
  const { questions, config } = session;
  const [filter, setFilter] = useState('all');
  const status = questions.map((q, i) => (result.answers[i] == null ? 'skip' : q.options[result.answers[i]].correct ? 'ok' : 'ko'));
  const ok = status.filter((x) => x === 'ok').length;
  const ko = status.filter((x) => x === 'ko').length;
  const skip = status.filter((x) => x === 'skip').length;
  const pct = (ok / questions.length) * 100;
  const [title, text] = verdict(pct);
  const shown = questions.map((q, i) => [q, i]).filter(([, i]) => filter === 'all' || (filter === 'ok' ? status[i] === 'ok' : status[i] !== 'ok'));
  const subj = config.subject !== 'mix' ? getSubject(config.subject) : null;
  const [record, setRecord] = useState(false);
  // Meilleur score enregistré seulement pour un examen complet (pas pour « refaire les erreurs »)
  useEffect(() => { if (subj && !config.retry) setRecord(recordScore(subj.slug, Math.round(pct))); }, []);
  const best = useProgress().best[subj?.slug];

  return (
    <div className="container quiz-page">
      <section className="card result-hero">
        <div className="result-glow" aria-hidden="true" />
        <ScoreRing pct={pct} label={`${ok}/${questions.length}`} color={pct >= 70 ? '#12805c' : pct >= 50 ? '#b7791f' : '#c93a32'} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="faint small">{config.title}{config.retry ? '' : config.mode === 'examen' ? ' · Mode examen' : ' · Mode entraînement'}</div>
          {subj && !config.retry && best !== undefined && <div className="tiny done-mark" style={{ marginTop: 4 }}>{record ? '🏆 Nouveau meilleur score !' : `Votre meilleur score : ${best} %`}</div>}
          <h1 style={{ marginTop: 6 }}>{result.timedOut ? 'Temps écoulé — ' : ''}{title}</h1>
          <p className="muted" style={{ marginTop: 8 }}>{text}</p>
          <div className="result-stats">
            <span><CircleCheck style={{ color: 'var(--success)' }} /><b className="num">{ok}</b> correcte{ok > 1 ? 's' : ''}</span>
            <span><CircleX style={{ color: 'var(--danger)' }} /><b className="num">{ko}</b> incorrecte{ko > 1 ? 's' : ''}</span>
            <span><CircleDot className="faint" /><b className="num">{skip}</b> sans réponse</span>
            <span><Clock className="faint" /><b className="num">{Math.floor(result.seconds / 60)} min {String(result.seconds % 60).padStart(2, '0')} s</b></span>
          </div>
          <div className="row" style={{ flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
            {wrongCount > 0 && <button className="btn btn-primary" onClick={onRetryWrong}><Target />Refaire mes {wrongCount} erreur{wrongCount > 1 ? 's' : ''}</button>}
            <button className="btn" onClick={onRestart}><RotateCcw />Nouveau tirage</button>
            <button className="btn btn-ghost" onClick={onNew}><ArrowLeft />Changer de matière</button>
            {subj && <a className="btn btn-ghost" href={href.subject(subj.slug)}><ListChecks />Revoir le cours</a>}
          </div>
          {config.retry && <p className="faint small" style={{ marginTop: 10 }}>Les séances de révision des erreurs ne sont pas comptées dans vos statistiques.</p>}
        </div>
      </section>

      <div className="sec-label" style={{ marginTop: 28 }}>
        <h2>Correction détaillée</h2>
        <Tabs label="Filtrer la correction" value={filter} onChange={setFilter} items={[{ id: 'all', label: 'Toutes', n: questions.length }, { id: 'ko', label: 'À revoir', n: ko + skip }, { id: 'ok', label: 'Correctes', n: ok }]} />
      </div>

      <div className="stack" style={{ gap: 12 }}>
        {shown.length === 0 && <EmptyState icon={CircleCheck} title={filter === 'ko' ? 'Aucune erreur !' : 'Aucune bonne réponse cette fois'}>{filter === 'ko' ? 'Toutes vos réponses sont correctes.' : 'Lisez les explications pour progresser.'}</EmptyState>}
        {shown.map(([q, i]) => (
          <article key={i} className={'card review ' + status[i]}>
            <div className="review-head">
              <span className={'review-badge ' + status[i]}>{status[i] === 'ok' ? <CircleCheck /> : status[i] === 'ko' ? <CircleX /> : <CircleDot />}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <small className="faint">Question {i + 1}{config.subject === 'mix' ? ` · ${getSubject(q.subject)?.name}` : ''}{status[i] === 'skip' ? ' · sans réponse' : ''}</small>
                <h3 style={{ marginTop: 4, fontSize: 15.5, lineHeight: 1.4 }}>{q.q}</h3>
              </div>
            </div>
            {q.code && <div style={{ marginTop: 12 }}><CodeBlock code={q.code} lang={langFor(q.subject)} /></div>}
            <div className="review-options">
              {q.options.map((o, k) => {
                const mine = result.answers[i] === k;
                const cls = o.correct ? 'correct' : mine ? 'wrong' : '';
                return (
                  <div key={k} className={'review-opt ' + cls}>
                    <span className="opt-letter">{LETTERS[k]}</span>
                    <span style={{ flex: 1 }}>{o.text}</span>
                    {o.correct && <span className="review-tag ok">Bonne réponse</span>}
                    {mine && !o.correct && <span className="review-tag ko">Votre réponse</span>}
                  </div>
                );
              })}
            </div>
            <div className="explain"><b>Explication · </b>{q.explain}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
