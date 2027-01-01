import { useEffect, useMemo, useState } from 'react';
import { GraduationCap, Clock, Award, Hourglass, Play, FileText, CircleCheck, Upload, SearchX, Info, Sparkles } from 'lucide-react';
import { EXAM_KINDS } from '../../data/resourceTypes.js';
import { resourcesOf } from '../../data/resources.js';
import { QUIZ_BANK } from '../../data/quizzes.js';
import { takePendingOpen, setPendingOpen } from '../../lib/search.js';
import { navigate, href } from '../../lib/router.js';
import { EmptyState, Badge } from '../ui/index.jsx';

const fmtDuration = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? String(m % 60).padStart(2, '0') : ''}` : `${m} min`);

function ExamCard({ x, highlight }) {
  const k = EXAM_KINDS[x.kind];
  return (
    <article id={'examen-' + x.id} className={'card exam-card' + (highlight ? ' flash' : '')} style={{ '--c': k.color }}>
      <span className="exam-icon"><GraduationCap /></span>
      <div className="exam-body">
        <div className="row wrap" style={{ gap: 6 }}>
          <Badge color={k.color}>{k.label}</Badge>
          {x.session && <span className="tiny faint">{x.session}</span>}
        </div>
        <h4 className="exam-title">{x.title}</h4>
        <p className="muted small">{x.description}</p>
        <div className="exam-meta">
          {x.duration && <span><Clock />{fmtDuration(x.duration)}</span>}
          {x.points && <span><Award />Barème /{x.points}</span>}
          {x.credit && <span>Proposé par {x.credit}</span>}
          {x.file && <span><FileText />{x.file.format}{x.file.pages ? ` · ${x.file.pages} page${x.file.pages > 1 ? 's' : ''}` : ''}</span>}
          {x.quiz
            ? <span className="ok"><CircleCheck />Correction automatique détaillée</span>
            : x.correction || x.solutionId ? <span className="ok"><CircleCheck />{x.solutionId ? 'Corrigé DEVHUB disponible' : 'Corrigé disponible'}</span> : <span><Hourglass />Corrigé à venir</span>}
        </div>
      </div>
      <div className="exam-actions">
        {x.quiz ? (
          <a className="btn btn-primary btn-sm" href={href.quiz(x.subject)}><Play />Passer l’examen</a>
        ) : x.file ? (
          <a className="btn btn-sm" href={x.file.url} target="_blank" rel="noopener noreferrer"><FileText />Ouvrir le sujet</a>
        ) : (
          <span className="btn btn-sm" aria-disabled="true" title="Le sujet n’a pas encore été déposé"><Hourglass />Sujet à venir</span>
        )}
        {x.solutionId && <button className="btn btn-ghost btn-sm" onClick={() => { setPendingOpen({ exercise: x.solutionId }); navigate(href.subject(x.subject, 'exercices')); }}><CircleCheck />Corrigé DEVHUB</button>}
        {x.correction && <a className="btn btn-ghost btn-sm" href={x.correction.url} target="_blank" rel="noopener noreferrer">{x.correction.format === 'Archive ZIP' ? 'Corrigé (ZIP)' : x.correction.format === 'Dossier' ? 'Corrigé (code)' : 'Corrigé'}</a>}
      </div>
    </article>
  );
}

export default function ExamensSection({ subject: s }) {
  const all = useMemo(() => resourcesOf(s.slug, 'examens'), [s.slug]);
  const [kind, setKind] = useState('all');
  const [year, setYear] = useState('all');
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    const id = takePendingOpen('exam');
    if (id) {
      setFlash(id);
      setTimeout(() => document.getElementById('examen-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
      setTimeout(() => setFlash(null), 2400);
    }
  }, []);

  const years = [...new Set(all.map((x) => x.year ?? 0))].sort((a, b) => b - a);
  const yearOf = (x) => x.year ?? 0;
  const placeholders = all.some((x) => !x.file && !x.quiz);
  const kinds = Object.keys(EXAM_KINDS).filter((k) => all.some((x) => x.kind === k));
  const list = all.filter((x) => (kind === 'all' || (kind === 'corriges' ? (x.correction || x.solutionId || x.quiz) : x.kind === kind)) && (year === 'all' || yearOf(x) === Number(year)));
  const propose = () => { setPendingOpen({ contactSubject: `Proposition d’examen — ${s.name}` }); navigate('contact'); };

  if (!all.length) {
    return (
      <EmptyState icon={GraduationCap} title="Aucun examen pour le moment"
        actions={<><button className="btn btn-primary" onClick={propose}><Upload />Proposer un sujet d’examen</button><a className="btn" href={href.subject(s.slug, 'exercices')}>S’entraîner avec les exercices</a></>}>
        Les EFM et anciens examens de {s.name} n’ont pas encore été ajoutés. Si vous en avez une copie, vous pouvez la partager.
      </EmptyState>
    );
  }

  return (
    <div>
      {placeholders
        ? <div className="info-strip"><Info /><span>Les sujets marqués « à venir » sont prévus dans l’archive : ils seront mis en ligne dès réception des documents. Les examens blancs interactifs sont déjà disponibles.</span></div>
        : <div className="info-strip"><Info /><span>Les sujets sont les documents originaux (PDF ou photos) : ils s’ouvrent dans un nouvel onglet.</span></div>}
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Type d’examen">
          <button className={'chip' + (kind === 'all' ? ' on' : '')} onClick={() => setKind('all')} aria-pressed={kind === 'all'}>Tous <span className="n">{all.length}</span></button>
          {kinds.map((k) => <button key={k} className={'chip' + (kind === k ? ' on' : '')} onClick={() => setKind(k)} aria-pressed={kind === k}>{EXAM_KINDS[k].plural} <span className="n">{all.filter((x) => x.kind === k).length}</span></button>)}
          <button className={'chip' + (kind === 'corriges' ? ' on' : '')} onClick={() => setKind('corriges')} aria-pressed={kind === 'corriges'}>Corrigés disponibles <span className="n">{all.filter((x) => x.correction || x.solutionId || x.quiz).length}</span></button>
        </div>
        <span className="spacer" />
        {years.length > 1 && (
          <select className="input select" style={{ width: 'auto' }} value={year} onChange={(e) => setYear(e.target.value)} aria-label="Année">
            <option value="all">Toutes les années</option>
            {years.map((y) => <option key={y} value={y}>{y || 'Autres sujets'}</option>)}
          </select>
        )}
      </div>

      {QUIZ_BANK[s.slug] && kind === 'all' && year === 'all' && (
        <a className="quiz-promo" href={href.quiz(s.slug)}>
          <span className="quiz-promo-icon"><Sparkles /></span>
          <span style={{ flex: 1, minWidth: 0 }}><b>Testez-vous maintenant</b><small>{QUIZ_BANK[s.slug].length} questions de QCM sur {s.name}, avec correction et explications.</small></span>
          <span className="btn btn-primary btn-sm hide-sm"><Play />Commencer</span>
        </a>
      )}

      {list.length === 0 ? (
        <EmptyState icon={SearchX} title="Aucun examen pour ce filtre" actions={<button className="btn" onClick={() => { setKind('all'); setYear('all'); }}>Tout afficher</button>}>Choisissez un autre type ou une autre année.</EmptyState>
      ) : (
        years.filter((y) => list.some((x) => yearOf(x) === y)).map((y) => {
          const items = list.filter((x) => yearOf(x) === y);
          return (
            <section key={y} className="year-group">
              <h3 className="year-title"><span>{y || 'Autres sujets'}</span>{items.length} document{items.length > 1 ? 's' : ''}</h3>
              <div className="exam-list">{items.map((x) => <ExamCard key={x.id} x={x} highlight={flash === x.id} />)}</div>
            </section>
          );
        })
      )}
    </div>
  );
}
