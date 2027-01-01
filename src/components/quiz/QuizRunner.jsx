import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Flag, Send, Timer, X, TriangleAlert } from 'lucide-react';
import { getSubject } from '../../data/subjects.js';
import { CodeBlock, Modal, SubjectTile } from '../ui/index.jsx';
import { langFor } from '../ui/highlight.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function QuizRunner({ session, onSubmit, onQuit }) {
  const { questions, config } = session;
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState(() => questions.map(() => null));
  const [flags, setFlags] = useState(() => questions.map(() => false));
  const [confirm, setConfirm] = useState(null); // 'submit' | 'quit'
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(Date.now());
  const doneRef = useRef(false);
  const limit = config.duration ? config.duration * 60 : null;
  const left = limit != null ? Math.max(0, limit - elapsed) : null;

  const q = questions[i];
  const answered = answers.filter((a) => a != null).length;
  const s = getSubject(q.subject);

  const submit = useCallback((ans = answers) => {
    if (doneRef.current) return;
    doneRef.current = true;
    const seconds = Math.round((Date.now() - startRef.current) / 1000);
    const score = questions.reduce((t, qq, k) => t + (ans[k] != null && qq.options[ans[k]].correct ? 1 : 0), 0);
    onSubmit({ answers: ans, seconds, score, timedOut: limit != null && seconds >= limit });
  }, [answers, questions, config, onSubmit, limit]);

  useEffect(() => {
    const t = setInterval(() => setElapsed(Math.round((Date.now() - startRef.current) / 1000)), 500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (left === 0) submit(); }, [left, submit]);

  const choose = (k) => setAnswers((a) => a.map((v, j) => (j === i ? k : v)));
  const go = (n) => setI(Math.max(0, Math.min(questions.length - 1, n)));

  useEffect(() => {
    const onKey = (e) => {
      if (confirm || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= q.options.length) choose(n - 1);
      const L = LETTERS.indexOf(e.key.toUpperCase());
      if (L >= 0 && L < q.options.length && e.key.length === 1) choose(L);
      if (e.key === 'ArrowRight') go(i + 1);
      if (e.key === 'ArrowLeft') go(i - 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const unanswered = questions.length - answered;
  const warn = left != null && left <= 60;

  return (
    <div className="container quiz-page">
      <div className="quiz-top">
        <div className="row" style={{ gap: 12, minWidth: 0 }}>
          {s && <SubjectTile slug={q.subject} size={40} />}
          <div style={{ minWidth: 0 }}>
            <b className="ellipsis" style={{ display: 'block' }}>{config.title}</b>
            <small className="faint">{config.mode === 'examen' ? 'Mode examen' : 'Mode entraînement'} · {answered}/{questions.length} répondues</small>
          </div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          {left != null && <span className={'timer' + (warn ? ' warn' : '')} role="timer" aria-label="Temps restant"><Timer />{fmt(left)}</span>}
          <button className="btn btn-ghost btn-sm" onClick={() => setConfirm('quit')}><X />Quitter</button>
        </div>
      </div>
      <div className="bar quiz-bar"><span style={{ width: `${((i + 1) / questions.length) * 100}%` }} /></div>

      <div className="quiz-layout">
        <section className="card question-card" aria-live="polite">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="faint small">Question {i + 1} sur {questions.length}{config.subject === 'mix' && s ? ` · ${s.name}` : ''}</span>
            <button className={'btn btn-sm ' + (flags[i] ? 'flag-on' : '')} aria-pressed={flags[i]} onClick={() => setFlags((f) => f.map((v, j) => (j === i ? !v : v)))}>
              <Flag />{flags[i] ? 'Marquée' : 'Marquer pour revoir'}
            </button>
          </div>
          <h2 className="question">{q.q}</h2>
          {q.code && <CodeBlock code={q.code} lang={langFor(q.subject)} />}
          <div className="options" role="radiogroup" aria-label="Réponses">
            {q.options.map((o, k) => (
              <button key={k} role="radio" aria-checked={answers[i] === k} className={'option' + (answers[i] === k ? ' on' : '')} onClick={() => choose(k)}>
                <span className="opt-letter">{LETTERS[k]}</span>
                <span className="opt-text">{o.text}</span>
              </button>
            ))}
          </div>
          <div className="row quiz-nav">
            <button className="btn" onClick={() => go(i - 1)} disabled={i === 0}><ChevronLeft />Précédente</button>
            <span className="spacer" />
            {i < questions.length - 1
              ? <button className="btn btn-primary" onClick={() => go(i + 1)}>Suivante<ChevronRight /></button>
              : <button className="btn btn-primary" onClick={() => (unanswered || flags.some(Boolean) ? setConfirm('submit') : submit())}><Send />Terminer</button>}
          </div>
        </section>

        <aside className="card card-pad q-nav-card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <b className="small">Questions</b>
            <span className="faint small">{answered}/{questions.length}</span>
          </div>
          <div className="q-grid">
            {questions.map((_, k) => (
              <button key={k} className={'q-dot' + (k === i ? ' cur' : '') + (answers[k] != null ? ' ans' : '') + (flags[k] ? ' flag' : '')} onClick={() => go(k)} aria-label={`Question ${k + 1}${answers[k] != null ? ', répondue' : ''}${flags[k] ? ', marquée' : ''}`}>
                {k + 1}
              </button>
            ))}
          </div>
          <div className="q-legend">
            <span><i className="lg ans" />Répondue</span>
            <span><i className="lg flag" />Marquée</span>
            <span><i className="lg" />À faire</span>
          </div>
          <button className="btn btn-block" style={{ marginTop: 16 }} onClick={() => (unanswered || flags.some(Boolean) ? setConfirm('submit') : submit())}><Send />Soumettre</button>
        </aside>
      </div>

      {confirm === 'submit' && (
        <Modal onClose={() => setConfirm(null)} title="Soumettre vos réponses ?"
          icon={<span className="tile" style={{ '--c': '#b7791f', '--s': '42px' }}><TriangleAlert /></span>}
          footer={<><button className="btn btn-ghost" onClick={() => setConfirm(null)} data-autofocus>Continuer le QCM</button><button className="btn btn-primary" onClick={() => submit()}><Send />Soumettre</button></>}>
          <p className="muted">
            {unanswered > 0 && <>Il reste <b style={{ color: 'var(--text)' }}>{unanswered} question{unanswered > 1 ? 's' : ''} sans réponse</b> (comptée{unanswered > 1 ? 's' : ''} comme fausse{unanswered > 1 ? 's' : ''}). </>}
            {flags.some(Boolean) && <>Vous avez {flags.filter(Boolean).length} question(s) marquée(s) pour revoir.</>}
          </p>
        </Modal>
      )}
      {confirm === 'quit' && (
        <Modal onClose={() => setConfirm(null)} title="Quitter le QCM ?"
          footer={<><button className="btn btn-ghost" onClick={() => setConfirm(null)} data-autofocus>Rester</button><button className="btn" onClick={onQuit}>Quitter sans enregistrer</button></>}>
          <p className="muted">Votre progression dans ce QCM sera perdue et aucun score ne sera enregistré.</p>
        </Modal>
      )}
    </div>
  );
}
