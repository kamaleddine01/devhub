import { BookOpen, PencilRuler, GraduationCap } from 'lucide-react';
import { SECTIONS } from '../../data/resourceTypes.js';
import { href } from '../../lib/router.js';

const ICONS = { cours: BookOpen, exercices: PencilRuler, examens: GraduationCap };

// Les trois sections, identiques pour toutes les matières.
export default function SectionNav({ slug, current, counts }) {
  return (
    <nav className="section-nav" aria-label="Sections de la matière">
      {SECTIONS.map((s) => {
        const I = ICONS[s.id];
        const on = current === s.id;
        return (
          <a key={s.id} href={href.subject(slug, s.id)} className={'section-tab' + (on ? ' on' : '')} aria-current={on ? 'page' : undefined}>
            <span className="section-tab-icon"><I /></span>
            <span style={{ minWidth: 0 }}>
              <b>{s.label}</b>
              <small>{counts[s.id]} ressource{counts[s.id] > 1 ? 's' : ''}</small>
            </span>
          </a>
        );
      })}
    </nav>
  );
}
