// Cartes de révision : les définitions clés de la matière et celles des leçons / fiches résumés.
// Recto = le terme, verso = la définition. « Je sais » retire la carte du paquet du tour en cours.
import { useMemo, useState } from 'react';
import { RotateCw, Shuffle, Check, Undo2, Layers } from 'lucide-react';
import { getSubject } from '../../data/subjects.js';
import { resourcesOf } from '../../data/resources.js';
import { Modal, SubjectTile } from '../ui/index.jsx';

export function cardsOf(slug) {
  const s = getSubject(slug);
  const map = new Map();
  const add = (term, def, source) => { const k = term.trim().toLowerCase(); if (!map.has(k)) map.set(k, { term: term.trim(), def: def.trim(), source }); };
  (s.definitions || []).forEach(([t, d]) => add(t, d, 'Définitions clés'));
  resourcesOf(slug, 'cours').forEach((r) => (r.content || []).forEach((b) => b.def && add(b.def[0], b.def[1], r.title)));
  return [...map.values()];
}

const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export default function Flashcards({ slug, onClose }) {
  const all = useMemo(() => cardsOf(slug), [slug]);
  const s = getSubject(slug);
  const [deck, setDeck] = useState(all);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [known, setKnown] = useState(0);
  const card = deck[i];
  const next = (remove) => {
    setFlip(false);
    if (remove) {
      const d = deck.filter((_, k) => k !== i);
      setKnown((n) => n + 1); setDeck(d); setI((x) => (d.length ? x % d.length : 0));
    } else setI((x) => (x + 1) % deck.length);
  };
  const restart = (mix) => { setDeck(mix ? shuffle(all) : all); setI(0); setFlip(false); setKnown(0); };

  return (
    <Modal wide onClose={onClose} icon={<SubjectTile slug={slug} size={44} />}
      title={<><span className="tiny faint" style={{ fontWeight: 600 }}>{s.name}</span><h3 id="modal-title" style={{ fontSize: 22, marginTop: 4 }}>Cartes de révision</h3></>}
      footer={<><button className="btn btn-ghost" onClick={() => restart(true)}><Shuffle />Mélanger</button><button className="btn" onClick={onClose}>Fermer</button></>}>
      {card ? (
        <div className="fc-wrap">
          <div className="fc-meta"><span>{known} sue{known > 1 ? 's' : ''} · {deck.length} restante{deck.length > 1 ? 's' : ''}</span><span>{card.source}</span></div>
          <button className={'fc-card' + (flip ? ' flipped' : '')} onClick={() => setFlip((f) => !f)} aria-label={flip ? 'Voir le terme' : 'Voir la définition'}>
            <span className="fc-face fc-front"><small>Terme</small><b>{card.term}</b><span className="fc-hint"><RotateCw />Touchez pour voir la définition</span></span>
            <span className="fc-face fc-back"><small>{card.term}</small><span>{card.def}</span></span>
          </button>
          <div className="fc-actions">
            <button className="btn" onClick={() => next(false)}><Undo2 />À revoir</button>
            <button className="btn btn-primary" onClick={() => next(true)}><Check />Je sais</button>
          </div>
        </div>
      ) : (
        <div className="fc-done">
          <b>Bravo, les {all.length} cartes sont sues 🎉</b>
          <button className="btn btn-primary" onClick={() => restart(true)}><Shuffle />Recommencer dans un autre ordre</button>
        </div>
      )}
    </Modal>
  );
}

export function FlashcardsButton({ slug, className = 'btn' }) {
  const [open, setOpen] = useState(false);
  const n = useMemo(() => cardsOf(slug).length, [slug]);
  if (n < 4) return null;
  return (
    <>
      <button className={className} onClick={() => setOpen(true)}><Layers />Cartes de révision <span className="faint">({n})</span></button>
      {open && <Flashcards slug={slug} onClose={() => setOpen(false)} />}
    </>
  );
}
