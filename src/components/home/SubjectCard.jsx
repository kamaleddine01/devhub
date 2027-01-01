import { ArrowUpRight, BookOpen, PencilRuler, GraduationCap } from 'lucide-react';
import { countsOf } from '../../data/resources.js';
import { href } from '../../lib/router.js';
import { Tile } from '../ui/index.jsx';

export default function SubjectCard({ subject: s }) {
  const c = countsOf(s.slug);
  return (
    <a href={href.subject(s.slug)} className="card card-link subject-card" style={{ '--c': s.color }}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Tile icon={s.icon} color={s.color} size={52} className="subject-tile" />
        <span className="subject-go" aria-hidden="true"><ArrowUpRight /></span>
      </div>
      <div>
        <h3>{s.name}</h3>
        <p className="subject-tag">{s.tagline}</p>
      </div>
      <p className="muted small clamp-2">{s.description}</p>
      <div className="subject-counts">
        <span title="Cours et documentations"><BookOpen />{c.cours}<em>cours</em></span>
        <span title="Exercices"><PencilRuler />{c.exercices}<em>exercices</em></span>
        <span title="Examens"><GraduationCap />{c.examens}<em>examens</em></span>
      </div>
    </a>
  );
}
