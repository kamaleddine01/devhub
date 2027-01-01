import { ArrowRight, Clock, Hourglass, CircleCheck } from 'lucide-react';
import { useProgress } from '../../lib/progress.js';
import { COURS_KINDS, LEVELS } from '../../data/resourceTypes.js';
import { isAvailable } from '../../data/resources.js';
import { href } from '../../lib/router.js';
import { Badge, Tile } from '../ui/index.jsx';
import { formatLong } from '../../lib/dates.js';

// Une ligne de la section « Cours & Documentations ».
export default function ResourceRow({ r }) {
  const p = useProgress();
  const k = COURS_KINDS[r.kind];
  const avail = isAvailable(r);
  return (
    <a href={href.doc(r.id)} className={'res-row' + (avail ? '' : ' soon')}>
      <Tile icon={k.icon} color={k.color} size={44} />
      <span className="res-body">
        <span className="res-kind" style={{ color: k.color }}>{k.label}</span>
        <b className="res-title">{r.title}</b>
        <span className="res-desc">{r.description}</span>
        <span className="res-meta">
          <Badge color={LEVELS[r.level]?.color}>{LEVELS[r.level]?.label}</Badge>
          {r.file && <Badge variant="plain">{r.file.format}{r.file.pages ? ` · ${r.file.pages} p.` : ''}</Badge>}
          {r.minutes && <span className="row tiny faint" style={{ gap: 4 }}><Clock width={13} height={13} />{r.minutes} min</span>}
          {r.source === 'drive' && <span className="tiny faint hide-sm">Document original</span>}
          {r.credit && <span className="tiny faint">Proposé par {r.credit}</span>}
          {p.read[r.id] && <span className="tiny row done-mark" style={{ gap: 4 }}><CircleCheck width={14} height={14} />Lu</span>}
          {r.date && <span className="tiny faint hide-sm">Mis à jour le {formatLong(r.date)}</span>}
        </span>
      </span>
      <span className="res-action">
        {avail ? <span className="res-cta">{r.content ? 'Lire' : 'Ouvrir'} <ArrowRight /></span> : <Badge variant="soon"><Hourglass />À venir</Badge>}
      </span>
    </a>
  );
}
