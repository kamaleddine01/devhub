// Template unique utilisé par les 14 matières.
import { ArrowLeft, ArrowRight, Play, BookOpen, Layers, PencilRuler, GraduationCap, Sparkles } from 'lucide-react';
import { getSubject, getCategory, subjectsOf } from '../data/subjects.js';
import { chaptersOf } from '../data/subjects.js';
import { countsOf, resourcesOf } from '../data/resources.js';
import { QUIZ_BANK } from '../data/quizzes.js';
import { SECTIONS } from '../data/resourceTypes.js';
import { href } from '../lib/router.js';
import { Tile, Badge } from '../components/ui/index.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import SectionNav from '../components/subject/SectionNav.jsx';
import CoursSection from '../components/subject/CoursSection.jsx';
import ExercicesSection from '../components/subject/ExercicesSection.jsx';
import ExamensSection from '../components/subject/ExamensSection.jsx';
import NotFound from './NotFound.jsx';
import { FlashcardsButton } from '../components/subject/Flashcards.jsx';
import { useProgress, subjectProgress } from '../lib/progress.js';

function SubjectProgress({ slug }) {
  const p = useProgress();
  const pr = subjectProgress(p, resourcesOf(slug));
  const best = p.best[slug];
  if (!pr.done && best === undefined) return null;
  return (
    <div className="subject-progress">
      <div className="bar" aria-hidden="true"><span style={{ width: pr.pct + '%' }} /></div>
      <span className="tiny" style={{ fontWeight: 700 }}>{pr.pct} % parcouru{best !== undefined ? ` · meilleur examen blanc : ${best} %` : ''}</span>
    </div>
  );
}

export default function Subject({ slug, section }) {
  const s = getSubject(slug);
  if (!s) return <NotFound />;
  const cat = getCategory(s.category);
  const counts = countsOf(slug);
  const sec = SECTIONS.find((x) => x.id === section) || SECTIONS[0];
  const first = resourcesOf(slug, 'cours').find((r) => r.content);
  const siblings = subjectsOf(s.category);
  const idx = siblings.findIndex((x) => x.slug === slug);
  const prev = siblings[idx - 1];
  const next = siblings[idx + 1];

  return (
    <div className="page">
      <header className="subject-hero" style={{ '--c': s.color }}>
        <div className="subject-hero-bg" aria-hidden="true" />
        <div className="container">
          <Breadcrumbs items={[{ label: 'Accueil', href: '#accueil' }, { label: 'Matières', href: '#matieres' }, { label: cat.title, href: href.category(cat.id) }, { label: s.name }]} />
          <div className="subject-hero-grid">
            <Tile icon={s.icon} color={s.color} size={84} solid />
            <div style={{ minWidth: 0 }}>
              <div className="row wrap" style={{ gap: 8, marginBottom: 10 }}>
                <Badge color={cat.color}>Catégorie {cat.number} · {cat.title}</Badge>
                {s.module && <Badge variant="plain">Module {s.module}</Badge>}
              </div>
              <h1>{s.name}</h1>
              <p className="subject-tagline" lang={s.slug === 'arabe' ? 'ar' : undefined}>{s.tagline}</p>
              <p className="subject-desc">{s.description}</p>
              <div className="subject-stats">
                <span><Layers />{chaptersOf(s, resourcesOf(s.slug)).filter((c) => !c.module).length} chapitres</span>
                <span><BookOpen />{counts.cours} cours</span>
                <span><PencilRuler />{counts.exercices} exercices</span>
                <span><GraduationCap />{counts.examens} examens</span>
              </div>
              <SubjectProgress slug={s.slug} />
            </div>
            <div className="subject-hero-actions">
              {first && <a className="btn btn-primary" href={href.doc(first.id)}><Play />Commencer le cours</a>}
              {QUIZ_BANK[slug] && <a className="btn" href={href.quiz(slug)}><Sparkles />Examen blanc</a>}
              <FlashcardsButton slug={slug} />
            </div>
          </div>
        </div>
      </header>

      <div className="section-nav-wrap">
        <div className="container"><SectionNav slug={slug} current={sec.id} counts={counts} /></div>
      </div>

      <main className="container subject-main" id="contenu">
        <div className="section-intro">
          <h2>{sec.label}</h2>
          <p className="muted">{sec.desc}</p>
        </div>
        {sec.id === 'cours' && <CoursSection key={slug} subject={s} />}
        {sec.id === 'exercices' && <ExercicesSection key={slug} subject={s} />}
        {sec.id === 'examens' && <ExamensSection key={slug} subject={s} />}
      </main>

      <nav className="container sibling-nav" aria-label={`Autres matières — ${cat.title}`}>
        {prev ? (
          <a href={href.subject(prev.slug)} className="sibling"><ArrowLeft /><span><small>Matière précédente</small><b>{prev.name}</b></span></a>
        ) : <span />}
        <a href={href.category(cat.id)} className="sibling sibling-mid"><small>{cat.title}</small><b>Voir les {siblings.length} matières</b></a>
        {next ? (
          <a href={href.subject(next.slug)} className="sibling sibling-next"><span><small>Matière suivante</small><b>{next.name}</b></span><ArrowRight /></a>
        ) : <span />}
      </nav>
    </div>
  );
}
