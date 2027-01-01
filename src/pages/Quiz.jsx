// Examens blancs interactifs (QCM). #qcm-<matière> ou #qcm pour choisir la matière.
import { useMemo, useState } from 'react';
import { ListChecks, Timer, Shuffle, Play, Keyboard } from 'lucide-react';
import { QUIZ_BANK } from '../data/quizzes.js';
import { SUBJECTS, getSubject, getCategory } from '../data/subjects.js';
import { href } from '../lib/router.js';
import { SubjectTile } from '../components/ui/index.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import QuizRunner from '../components/quiz/QuizRunner.jsx';
import QuizResults from '../components/quiz/QuizResults.jsx';
import { useProgress } from '../lib/progress.js';

const shuffle = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };

function buildQuiz({ subject, count, mix }) {
  return shuffle(QUIZ_BANK[subject].map((q) => ({ ...q, subject }))).slice(0, count).map((q, i) => {
    const opts = q.options.map((text, j) => ({ text, correct: j === q.answer }));
    return { id: i, q: q.q, code: q.code, explain: q.explain, subject: q.subject, options: mix ? shuffle(opts) : opts };
  });
}

function Picker() {
  const list = SUBJECTS.filter((s) => QUIZ_BANK[s.slug]);
  const { best } = useProgress();
  return (
    <div className="page">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Accueil', href: '#accueil' }, { label: 'Examens blancs' }]} />
          <h1>Examens blancs interactifs</h1>
          <p className="page-hero-lead">Choisissez une matière pour lancer un QCM chronométré ou d’entraînement, corrigé question par question.</p>
        </div>
      </header>
      <section className="container" style={{ padding: '36px clamp(18px, 4vw, 40px) 96px' }}>
        <div className="quiz-pick">
          {list.map((s) => (
            <a key={s.slug} href={href.quiz(s.slug)} className="card card-link quiz-pick-item">
              <SubjectTile slug={s.slug} size={44} />
              <span><b>{s.name}</b><small>{QUIZ_BANK[s.slug].length} questions{best[s.slug] !== undefined ? ` · meilleur : ${best[s.slug]} %` : ''}</small></span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function Quiz({ slug }) {
  const s = getSubject(slug);
  const bank = s && QUIZ_BANK[slug];
  const max = bank ? bank.length : 0;
  const options = useMemo(() => [5, 10, 15].filter((n) => n < max).concat(max ? [max] : []), [max]);
  const [count, setCount] = useState(Math.min(10, max));
  const [mode, setMode] = useState('examen');
  const [mix, setMix] = useState(true);
  const [session, setSession] = useState(null);
  const [result, setResult] = useState(null);

  if (!bank) return <Picker />;
  const cat = getCategory(s.category);

  const start = (cfg) => {
    const questions = buildQuiz(cfg);
    setResult(null);
    setSession({ questions, config: { ...cfg, count: questions.length, duration: cfg.mode === 'examen' ? Math.ceil(questions.length * 1.5) : null } });
    window.scrollTo({ top: 0 });
  };

  const crumbs = <Breadcrumbs items={[{ label: 'Matières', href: '#matieres' }, { label: s.name, href: href.subject(slug) }, { label: 'Examens & EFM', href: href.subject(slug, 'examens') }, { label: 'Examen blanc' }]} />;

  if (session && !result) {
    return <div className="page quiz-wrap"><div className="container" style={{ paddingTop: 24 }}>{crumbs}</div><QuizRunner session={session} onQuit={() => setSession(null)} onSubmit={(r) => { setResult(r); window.scrollTo({ top: 0 }); }} /></div>;
  }
  if (session && result) {
    const wrong = session.questions.map((q, i) => (result.answers[i] == null || !q.options[result.answers[i]].correct ? i : -1)).filter((i) => i >= 0);
    return (
      <div className="page quiz-wrap">
        <div className="container" style={{ paddingTop: 24 }}>{crumbs}</div>
        <QuizResults session={session} result={result} wrongCount={wrong.length}
          onRestart={() => start({ ...session.config, retry: false, title: s.name })}
          onRetryWrong={() => {
            const qs = wrong.map((i, k) => ({ ...session.questions[i], id: k }));
            setResult(null);
            setSession({ questions: qs, config: { ...session.config, title: `Révision des erreurs — ${s.name}`, count: qs.length, retry: true, duration: session.config.duration ? Math.ceil(qs.length * 1.5) : null } });
          }}
          onNew={() => { setSession(null); setResult(null); }} />
      </div>
    );
  }

  const n = Math.min(count, max);
  return (
    <div className="page">
      <header className="subject-hero subject-hero-compact" style={{ '--c': s.color }}>
        <div className="subject-hero-bg" aria-hidden="true" />
        <div className="container">
          {crumbs}
          <div className="row" style={{ gap: 18, marginTop: 20, alignItems: 'flex-start' }}>
            <SubjectTile slug={slug} size={64} solid />
            <div>
              <span className="tiny faint" style={{ fontWeight: 700 }}>{cat.title}</span>
              <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)' }}>Examen blanc — {s.name}</h1>
              <p className="subject-desc">{max} questions disponibles. Tirage aléatoire à chaque tentative, correction détaillée à la fin.</p>
            </div>
          </div>
        </div>
      </header>
      <section className="container" style={{ padding: '36px clamp(18px, 4vw, 40px) 96px' }}>
        <div className="card card-pad quiz-setup">
          <div>
            <div className="step-label"><span>1</span>Nombre de questions</div>
            <div className="chips" role="radiogroup" aria-label="Nombre de questions">
              {options.map((o) => <button key={o} role="radio" aria-checked={n === o} className={'chip' + (n === o ? ' on' : '')} onClick={() => setCount(o)}>{o === max ? `Toutes (${o})` : o}</button>)}
            </div>
          </div>
          <div>
            <div className="step-label"><span>2</span>Mode</div>
            <div className="mode-list" role="radiogroup" aria-label="Mode">
              <button role="radio" aria-checked={mode === 'examen'} className={'mode' + (mode === 'examen' ? ' on' : '')} onClick={() => setMode('examen')}>
                <Timer /><span><b>Conditions d’examen</b><small>Chronométré · {Math.ceil(n * 1.5)} min pour {n} questions</small></span>
              </button>
              <button role="radio" aria-checked={mode === 'entrainement'} className={'mode' + (mode === 'entrainement' ? ' on' : '')} onClick={() => setMode('entrainement')}>
                <ListChecks /><span><b>Entraînement libre</b><small>Sans limite de temps</small></span>
              </button>
            </div>
            <label className="toggle" style={{ marginTop: 12 }}><input type="checkbox" checked={mix} onChange={(e) => setMix(e.target.checked)} /><span className="toggle-ui" aria-hidden="true" /><Shuffle width={15} height={15} />Mélanger l’ordre des réponses</label>
          </div>
          <div className="quiz-setup-foot">
            <p className="tiny faint row" style={{ gap: 6 }}><Keyboard width={15} height={15} />Touches 1 à 4 pour répondre, flèches ← → pour changer de question.</p>
            <button className="btn btn-primary btn-lg" onClick={() => start({ subject: slug, count: n, mode, mix, title: s.name })}><Play />Commencer · {n} questions</button>
          </div>
        </div>
      </section>
    </div>
  );
}
