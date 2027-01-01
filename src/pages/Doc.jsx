// Page de lecture d'une ressource de la section « Cours & Documentations ».
import { useEffect, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Clock, Calendar, Hourglass, FileText, Upload, PencilRuler, Play, Menu, ExternalLink, FolderOpen, CircleCheck } from 'lucide-react';
import { useProgress, toggleRead } from '../lib/progress.js';
import { getResource, resourcesOf, isAvailable } from '../data/resources.js';
import { getSubject, getCategory, chaptersOf } from '../data/subjects.js';
import { COURS_KINDS, LEVELS } from '../data/resourceTypes.js';
import { href, navigate } from '../lib/router.js';
import { setPendingOpen } from '../lib/search.js';
import { formatLong } from '../lib/dates.js';
import { Badge, Content, Tile, Icon, slugify } from '../components/ui/index.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import NotFound from './NotFound.jsx';

export default function Doc({ id }) {
  const r = getResource(id);
  useEffect(() => {
    if (r && r.category !== 'cours') navigate(href.subject(r.subject, r.category));
  }, [r]);
  const list = useMemo(() => (r ? resourcesOf(r.subject, 'cours') : []), [r]);
  if (!r) return <NotFound />;
  if (r.category !== 'cours') return null;

  const s = getSubject(r.subject);
  const cat = getCategory(s.category);
  const k = COURS_KINDS[r.kind];
  const chapters = chaptersOf(s, list);
  const ch = chapters.find((c) => c.id === r.chapter);
  const chLabel = ch ? (ch.module ? ch.title : `Chapitre ${ch.num} — ${ch.title}`) : null;
  const ordered = chapters.flatMap((c) => list.filter((x) => x.chapter === c.id));
  const i = ordered.findIndex((x) => x.id === r.id);
  const prev = ordered[i - 1];
  const next = ordered[i + 1];
  const toc = (r.content || []).filter((b) => b.h);
  const htmlBlock = r.content?.find((b) => b.lang === 'html');
  const cssBlock = r.content?.find((b) => b.lang === 'css');
  const exCount = resourcesOf(r.subject, 'exercices').filter((e) => e.chapter === r.chapter).length;
  const sameChapter = list.filter((x) => x.chapter === r.chapter && x.id !== r.id && x.content);

  const tryIt = () => {
    const cls = cssBlock?.code.match(/\.([a-zA-Z][\w-]*)/)?.[1] || 'demo';
    const demoHtml = `<div class="${cls}">\n  <div class="item">Élément 1</div>\n  <div class="item">Élément 2</div>\n  <div class="item">Élément 3</div>\n</div>`;
    const demoCss = '\n\n/* Style de démonstration */\n.item { padding: 16px; background: #e7ecff; border-radius: 8px; font-family: system-ui; }';
    setPendingOpen({ playground: { html: htmlBlock?.code || demoHtml, css: cssBlock ? cssBlock.code + (htmlBlock ? '' : demoCss) : '' } });
    navigate('editeur');
  };
  const propose = () => { setPendingOpen({ contactSubject: `Document : ${r.title} (${s.name})` }); navigate('contact'); };
  const toExercises = () => { setPendingOpen({ exerciseChapter: r.chapter }); navigate(href.subject(s.slug, 'exercices')); };

  return (
    <div className="page doc-page">
      <div className="container">
        <div className="doc-top">
          <Breadcrumbs items={[{ label: 'Matières', href: '#matieres' }, { label: s.name, href: href.subject(s.slug) }, { label: 'Cours', href: href.subject(s.slug) }, { label: ch ? (ch.module ? 'Module complet' : `Chapitre ${ch.num}`) : r.title }]} />
        </div>
        <div className="doc-grid">
          <aside className="doc-side" aria-label={`Cours de ${s.name}`}>
            <a href={href.subject(s.slug)} className="doc-side-head"><Tile icon={s.icon} color={s.color} size={36} /><span><small>{cat.title}</small><b>{s.name}</b></span></a>
            <details className="doc-side-mobile">
              <summary><Menu width={16} height={16} />Sommaire du cours</summary>
              <DocNav s={s} list={list} current={r.id} />
            </details>
            <div className="doc-side-desktop"><DocNav s={s} list={list} current={r.id} /></div>
          </aside>

          <article className="doc-article">
            <header className="doc-header">
              <div className="row wrap" style={{ gap: 8 }}>
                <Badge color={k.color}><Icon name={k.icon} />{k.label}</Badge>
                {chLabel && <span className="tiny faint" style={{ fontWeight: 600 }}>{chLabel}</span>}
              </div>
              <h1>{r.title}</h1>
              <p className="doc-lead">{r.description}</p>
              <div className="doc-meta">
                <Badge color={LEVELS[r.level].color}>{LEVELS[r.level].label}</Badge>
                {r.minutes && <span><Clock />{r.minutes} min de lecture</span>}
                {r.credit && <span>Proposé par {r.credit}</span>}
                {r.file && <span><FileText />{r.file.format}{r.file.pages ? ` · ${r.file.pages} pages` : ''}{r.file.size ? ` · ${fmtSize(r.file.size)}` : ''}</span>}
                {r.date && <span><Calendar />Mis à jour le {formatLong(r.date)}</span>}
              </div>
            </header>

            {r.content && <Content blocks={r.content} />}
            {r.content && (htmlBlock || cssBlock) && (
              <div className="try-box"><span><b>Envie d’essayer ?</b> Ouvrez ce code dans l’éditeur HTML/CSS/JS et modifiez-le en direct.</span><button className="btn btn-dark" onClick={tryIt}><Play />Essayer dans l’éditeur</button></div>
            )}
            {r.file && <FileCard r={r} label={k.label} />}
            {!isAvailable(r) && (
              <div className="doc-soon">
                <div className="doc-soon-art" aria-hidden="true"><span /><span /><span /><Hourglass /></div>
                <div>
                  <h2>Document pas encore disponible</h2>
                  <p className="muted">Ce {k.label.toLowerCase()} fait partie du programme de {s.name}, mais son fichier n’a pas encore été ajouté à DEVHUB. Il apparaîtra sur cette page dès sa mise en ligne.</p>
                  <div className="row wrap" style={{ gap: 10, marginTop: 16 }}>
                    <button className="btn btn-primary" onClick={propose}><Upload />Je possède ce document</button>
                    {sameChapter[0] && <a className="btn" href={href.doc(sameChapter[0].id)}>Lire « {sameChapter[0].title} »</a>}
                  </div>
                </div>
              </div>
            )}

            {exCount > 0 && r.chapter !== 'module' && (
              <button className="doc-practice" onClick={toExercises}>
                <span className="tile" style={{ '--c': '#0e9384', '--s': '44px' }}><PencilRuler /></span>
                <span style={{ flex: 1, minWidth: 0 }}><b>Passez à la pratique</b><small>{exCount} exercice{exCount > 1 ? 's' : ''} sur le chapitre « {ch?.title} »</small></span>
                <ArrowRight />
              </button>
            )}

            {r.content && <ReadToggle id={r.id} />}

            <nav className="doc-pager" aria-label="Navigation entre les cours">
              {prev ? <a href={href.doc(prev.id)} className="pager"><small><ArrowLeft />Précédent</small><b>{prev.title}</b></a> : <span />}
              {next ? <a href={href.doc(next.id)} className="pager pager-next"><small>Suivant<ArrowRight /></small><b>{next.title}</b></a> : <a href={href.subject(s.slug, 'exercices')} className="pager pager-next"><small>Fin des cours<ArrowRight /></small><b>Passer aux exercices de {s.name}</b></a>}
            </nav>
          </article>

          {toc.length >= 2 && (
            <aside className="doc-toc" aria-label="Sur cette page">
              <div className="doc-toc-title">Sur cette page</div>
              <ul>{toc.map((b) => <li key={b.h}><a href={'#s-' + slugify(b.h)} onClick={(e) => { e.preventDefault(); document.getElementById('s-' + slugify(b.h))?.scrollIntoView({ behavior: 'smooth' }); }}>{b.h}</a></li>)}</ul>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

function ReadToggle({ id }) {
  const p = useProgress();
  const on = Boolean(p.read[id]);
  return (
    <button className={'done-toggle' + (on ? ' on' : '')} onClick={() => toggleRead(id)} aria-pressed={on}>
      <CircleCheck /><span><b>{on ? 'Lu' : 'Marquer comme lu'}</b><small>{on ? 'Ce cours compte dans votre progression. Cliquez pour annuler.' : 'Votre progression est enregistrée sur cet appareil, sans compte.'}</small></span>
    </button>
  );
}

const fmtSize = (b) => (b >= 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} Mo` : `${Math.max(1, Math.round(b / 1024))} Ko`);

// Encart d'ouverture d'un document original (hébergé sur Google Drive).
function FileCard({ r, label }) {
  const folder = r.file.url.includes('/folders/');
  return (
    <div className="file-card">
      <span className="file-card-icon">{folder ? <FolderOpen /> : <FileText />}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <b>{r.content ? 'Document d’origine' : label + ' — document original'}</b>
        <small>{folder ? `Dossier de ${r.file.pages || 'plusieurs'} image${r.file.pages > 1 ? 's' : ''} · ` : `${r.file.format} · `}{r.file.url.includes('drive.google.com') ? 's’ouvre dans Google Drive, dans un nouvel onglet.' : 's’ouvre dans un nouvel onglet.'}</small>
      </div>
      <a className="btn btn-primary" href={r.file.url} target="_blank" rel="noopener noreferrer"><ExternalLink />{folder ? 'Ouvrir le dossier' : 'Ouvrir le document'}</a>
    </div>
  );
}

function DocNav({ s, list, current }) {
  return (
    <ol className="doc-nav">
      {chaptersOf(s, list).map((c) => {
        const items = list.filter((x) => x.chapter === c.id);
        if (!items.length) return null;
        return (
          <li key={c.id}>
            <span className="doc-nav-ch">{c.module ? c.title : `${c.num}. ${c.title}`}</span>
            <ul>
              {items.map((x) => (
                <li key={x.id}>
                  <a href={href.doc(x.id)} className={(x.id === current ? 'on ' : '') + (isAvailable(x) ? '' : 'soon')} aria-current={x.id === current ? 'page' : undefined}>
                    {x.title}{!isAvailable(x) && <em>à venir</em>}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
