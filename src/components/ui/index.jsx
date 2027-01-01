// Composants d'interface réutilisables.
import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Lightbulb, X, CircleCheck, BookMarked, Play } from 'lucide-react';
import PyRunner from '../tools/PyRunner.jsx';
import Icon from './Icon.jsx';
import { highlight } from './highlight.js';
import { toast, useToasts } from './toast.js';
import { getSubject } from '../../data/subjects.js';

export { Icon, toast };

export function Badge({ color, children, variant, ...rest }) {
  return (
    <span className={'badge' + (variant ? ' badge-' + variant : '')} style={color ? { '--c': color } : undefined} {...rest}>
      {children}
    </span>
  );
}

// Tuile d'icône colorée (matière, type de ressource…)
export function Tile({ icon, color, size = 48, solid, className = '' }) {
  return (
    <span className={'tile' + (solid ? ' tile-solid' : '') + (className ? ' ' + className : '')} style={{ '--c': color, '--s': size + 'px' }}>
      <Icon name={icon} />
    </span>
  );
}

export function SubjectTile({ slug, size = 48, solid }) {
  const s = getSubject(slug);
  if (!s) return null;
  return <Tile icon={s.icon} color={s.color} size={size} solid={solid} />;
}

export function EmptyState({ icon: I = BookMarked, title, children, actions }) {
  return (
    <div className="empty">
      <div className="empty-art" aria-hidden="true"><I /></div>
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {actions && <div className="row">{actions}</div>}
    </div>
  );
}

const LANG_LABEL = { python: 'Python', js: 'JavaScript', html: 'HTML', css: 'CSS', sql: 'SQL', algo: 'Pseudo-code', bash: 'Terminal', php: 'PHP', text: 'Texte' };

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.append(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch { return false; }
  }
}

export function CodeBlock({ code, lang = 'text', actions, runnable = true }) {
  const [done, setDone] = useState(false);
  const [running, setRunning] = useState(false);
  const canRun = runnable && lang === 'python';
  const onCopy = async () => {
    const ok = await copyText(code);
    if (ok) { setDone(true); toast('Code copié dans le presse-papiers'); setTimeout(() => setDone(false), 1600); }
    else toast('Copie impossible ici : sélectionnez le code manuellement');
  };
  return (
    <div className="codeblock">
      <div className="codeblock-head">
        <span>{LANG_LABEL[lang] || lang}</span>
        <div className="row" style={{ gap: 4 }}>
          {actions}
          {canRun && !running && <button className="btn btn-ghost btn-sm run-btn" onClick={() => setRunning(true)} aria-label="Exécuter ce code Python"><Play />Exécuter</button>}
          <button className="btn btn-ghost btn-sm" onClick={onCopy} aria-label="Copier le code">
            {done ? <Check /> : <Copy />}{done ? 'Copié' : 'Copier'}
          </button>
        </div>
      </div>
      {running
        ? <PyRunner code={code} onClose={() => setRunning(false)} />
        : <pre><code>{highlight(code, lang).map((t, i) => (typeof t === 'string' ? t : <span key={i} className={t.cls}>{t.text}</span>))}</code></pre>}
    </div>
  );
}

export const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Rendu des blocs de contenu définis dans src/data/content (leçons, résumés…).
// Types : h, p, list, code, note, def, quote — `rtl: true` pour l'arabe.
export function Content({ blocks }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        const dir = b.rtl ? 'rtl' : undefined;
        const lang = b.rtl ? 'ar' : undefined;
        if (b.h) return <h3 key={i} id={'s-' + slugify(b.h)}>{b.h}</h3>;
        if (b.p) return <p key={i} dir={dir} lang={lang}>{b.p}</p>;
        if (b.list) return <div key={i} dir={dir} lang={lang}><ul>{b.list.map((x, j) => <li key={j}>{x}</li>)}</ul></div>;
        if (b.code) return <CodeBlock key={i} code={b.code} lang={b.lang} />;
        if (b.note) return <div key={i} className="note"><Lightbulb /><span>{b.note}</span></div>;
        if (b.def) return <dl key={i} className="def"><dt><BookMarked />{b.def[0]}</dt><dd>{b.def[1]}</dd></dl>;
        if (b.quote) return <blockquote key={i} className="quote-doc" dir={dir} lang={lang}>{b.quote}</blockquote>;
        return null;
      })}
    </div>
  );
}

// Gestion commune des fenêtres : Échap pour fermer, défilement bloqué, focus.
export function useOverlay(onClose) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeRef.current(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const prevFocus = document.activeElement;
    setTimeout(() => ref.current?.querySelector('[data-autofocus]')?.focus() || ref.current?.focus(), 30);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; prevFocus?.focus?.(); };
  }, []);
  return ref;
}

export function Modal({ onClose, title, icon, children, footer, wide }) {
  const ref = useOverlay(onClose);
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={'modal' + (wide ? ' modal-lg' : '')} role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={ref} tabIndex={-1}>
        <div className="modal-head">
          {icon}
          <div style={{ flex: 1 }}>{typeof title === 'string' ? <h3 id="modal-title" style={{ fontSize: 20 }}>{title}</h3> : title}</div>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose} aria-label="Fermer"><X /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

export function Toasts() {
  const items = useToasts();
  return (
    <div className="toasts" aria-live="polite">
      {items.map((t) => <div className="toast" key={t.id}><CircleCheck />{t.text}</div>)}
    </div>
  );
}

export function Tabs({ items, value, onChange, label }) {
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {items.map((it) => (
        <button key={it.id} role="tab" aria-selected={value === it.id} className={'tab' + (value === it.id ? ' on' : '')} onClick={() => onChange(it.id)}>
          {it.icon && <it.icon width={16} height={16} />}{it.label}{it.n != null && <span className="n">{it.n}</span>}
        </button>
      ))}
    </div>
  );
}
