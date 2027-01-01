import { subjectsOf } from '../../data/subjects.js';
import { Icon } from '../ui/index.jsx';
import SubjectCard from './SubjectCard.jsx';

export default function CategoryBlock({ category: c, headingLevel = 'h3' }) {
  const list = subjectsOf(c.id);
  const H = headingLevel;
  return (
    <section className="cat-block" id={'categorie-' + c.id} style={{ '--c': c.color }} aria-labelledby={'cat-title-' + c.id}>
      <div className="cat-head">
        <span className="cat-num" aria-hidden="true"><Icon name={c.icon} /></span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="cat-label">Catégorie {c.number} · {list.length} matière{list.length > 1 ? 's' : ''}</div>
          <H id={'cat-title-' + c.id} className="cat-title">{c.title} <span>{c.subtitle}</span></H>
          <p className="muted">{c.description}</p>
        </div>
      </div>
      <div className="subject-grid">{list.map((s) => <SubjectCard key={s.slug} subject={s} />)}</div>
    </section>
  );
}
