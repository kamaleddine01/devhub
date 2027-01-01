// Sommaire latéral des chapitres (cours et exercices).
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
export default function ChapterNav({ title = 'Sommaire', chapters, counts, active, onSelect, allLabel }) {
  return (
    <aside className="chapter-nav" aria-label={title}>
      <div className="chapter-nav-title">{title}</div>
      <ol>
        {allLabel && (
          <li><button className={!active ? 'on' : ''} onClick={() => onSelect(null)}><span className="ch-n">·</span><span className="ch-t">{allLabel}</span><span className="ch-c">{Object.values(counts).reduce((a, b) => a + b, 0)}</span></button></li>
        )}
        {chapters.map((c, i) => [
          c.part && c.part !== chapters[i - 1]?.part && <li key={'part-' + c.part} className="ch-part" aria-hidden="true">{c.part}</li>,
          <li key={c.id}>
            <button className={active === c.id ? 'on' : ''} onClick={() => onSelect(c.id)}>
              <span className="ch-n">{c.module ? '★' : c.num}</span>
              <span className="ch-t">{c.part ? cap(c.title.replace(new RegExp('^' + c.part + ' : '), '')) : c.title}</span>
              <span className="ch-c">{counts[c.id] || 0}</span>
            </button>
          </li>,
        ])}
      </ol>
    </aside>
  );
}
