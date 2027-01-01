import { useRef } from 'react';

// Éditeur léger : numéros de ligne, Tab = 2 espaces, Entrée conserve l'indentation.
export default function CodeEditor({ value, onChange, label, minRows = 14, indent = '  ' }) {
  const ta = useRef(null);
  const gutter = useRef(null);
  const lines = value.split('\n').length;

  const insert = (text, el, cursorShift = text.length) => {
    const { selectionStart: a, selectionEnd: b } = el;
    const next = value.slice(0, a) + text + value.slice(b);
    onChange(next);
    requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = a + cursorShift; });
  };
  const onKeyDown = (e) => {
    const el = e.currentTarget;
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); insert(indent, el); }
    else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
      const lineStart = value.lastIndexOf('\n', el.selectionStart - 1) + 1;
      const cur = value.slice(lineStart, el.selectionStart);
      let ind = cur.match(/^\s*/)[0];
      if (/[:{([]\s*$/.test(cur)) ind += indent;
      e.preventDefault();
      insert('\n' + ind, el);
    }
  };
  return (
    <div className="editor">
      <div className="editor-gutter" ref={gutter} aria-hidden="true">
        {Array.from({ length: Math.max(lines, minRows) }, (_, i) => <span key={i}>{i + 1}</span>)}
      </div>
      <textarea ref={ta} className="editor-area" value={value} spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-label={label}
        onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown}
        onScroll={(e) => { if (gutter.current) gutter.current.scrollTop = e.currentTarget.scrollTop; }}
        rows={minRows} />
    </div>
  );
}
