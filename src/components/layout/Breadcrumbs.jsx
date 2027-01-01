import { ChevronRight } from 'lucide-react';
import { to } from '../../lib/router.js';

// items : [{ label, href? }] — le dernier élément est la page courante.
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Fil d’Ariane">
      <ol className="crumbs" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {items.map((it, i) => (
          <li key={i} className="row" style={{ gap: 6 }}>
            {i > 0 && <ChevronRight aria-hidden="true" />}
            {it.href && i < items.length - 1 ? <a href={it.href.startsWith('#') ? to(it.href) : it.href}>{it.label}</a> : <span aria-current={i === items.length - 1 ? 'page' : undefined}>{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
