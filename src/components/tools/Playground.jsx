import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, RotateCcw, Copy, Smartphone, Tablet, Monitor, Trash2, Zap } from 'lucide-react';
import { PLAYGROUND_TEMPLATES } from '../../data/tools.js';
import { copyText, toast } from '../ui/index.jsx';
import { takePendingOpen } from '../../lib/search.js';
import CodeEditor from './CodeEditor.jsx';

const KEY = 'devhub:playground';
const SC = 'scr' + 'ipt';
// Pont console : relaie console.log / erreurs de l'aperçu vers DEVHUB.
const BRIDGE = `(function(){var p=function(t,a){try{parent.postMessage({__devhub:1,type:t,text:[].map.call(a,function(x){try{return typeof x==='object'?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(' ')},'*')}catch(e){}};['log','info','warn','error'].forEach(function(k){var o=console[k];console[k]=function(){p(k,arguments);o&&o.apply(console,arguments)}});window.addEventListener('error',function(e){p('error',[e.message+(e.lineno?' (ligne '+e.lineno+')':'')])});})();`;

function buildDoc({ html, css, js }) {
  return '<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>' + css + '</style><body>' + html +
    '<' + SC + '>' + BRIDGE + '</' + SC + '>' +
    (js.trim() ? '<' + SC + '>try{' + js + '\n}catch(e){console.error(e.message)}</' + SC + '>' : '') +
    '</body></html>';
}

function loadDraft() {
  const pending = takePendingOpen('playground');
  if (pending) return { html: pending.html, css: pending.css, js: '' };
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d.html === 'string') return d; } catch { /* ignore */ }
  const t = PLAYGROUND_TEMPLATES[0];
  return { html: t.html, css: t.css, js: t.js };
}

export default function Playground() {
  const [code, setCode] = useState(loadDraft);
  const [tab, setTab] = useState('html');
  const [auto, setAuto] = useState(true);
  const [doc, setDoc] = useState(() => buildDoc(code));
  const [logs, setLogs] = useState([]);
  const [device, setDevice] = useState('full');
  const frame = useRef(null);

  const run = () => { setLogs([]); setDoc(buildDoc(code)); };

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(code)); } catch { /* ignore */ }
    if (!auto) return;
    const t = setTimeout(run, 450);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, auto]);

  useEffect(() => {
    const on = (e) => {
      if (!e.data || !e.data.__devhub || e.source !== frame.current?.contentWindow) return;
      setLogs((l) => [...l.slice(-49), { type: e.data.type, text: e.data.text, id: Math.random() }]);
    };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);

  const set = (k) => (v) => setCode((c) => ({ ...c, [k]: v }));
  const loadTemplate = (id) => {
    const t = PLAYGROUND_TEMPLATES.find((x) => x.id === id);
    setCode({ html: t.html, css: t.css, js: t.js });
    setLogs([]);
    toast(`Modèle « ${t.name} » chargé`);
  };
  const full = useMemo(() => `<!-- HTML -->\n${code.html}\n\n/* CSS */\n${code.css}\n\n// JavaScript\n${code.js}`, [code]);
  const widths = { mobile: 375, tablet: 768, full: '100%' };

  return (
    <div className="pg">
      <div className="pg-toolbar">
        <select className="input select" style={{ width: 'auto' }} onChange={(e) => { if (e.target.value) loadTemplate(e.target.value); e.target.value = ''; }} defaultValue="" aria-label="Charger un modèle">
          <option value="" disabled>Charger un modèle…</option>
          {PLAYGROUND_TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <label className="toggle"><input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} /><span className="toggle-ui" aria-hidden="true" /><Zap width={14} height={14} className="faint" />Aperçu automatique</label>
        <span className="spacer" />
        <button className="btn btn-sm" onClick={async () => toast((await copyText(full)) ? 'Code complet copié' : 'Copie impossible ici')}><Copy />Copier</button>
        <button className="btn btn-sm" onClick={() => loadTemplate('vide')}><RotateCcw />Vider</button>
        <button className="btn btn-primary btn-sm" onClick={run}><Play />Exécuter</button>
      </div>

      <div className="pg-grid">
        <section className="pg-pane card">
          <div className="pg-tabs" role="tablist" aria-label="Langage">
            {[['html', 'HTML', '#fb923c'], ['css', 'CSS', '#38bdf8'], ['js', 'JavaScript', '#facc15']].map(([id, label, c]) => (
              <button key={id} role="tab" aria-selected={tab === id} className={'pg-tab' + (tab === id ? ' on' : '')} onClick={() => setTab(id)}>
                <span className="dot" style={{ '--c': c }} />{label}<span className="faint small num">{code[id].split('\n').length}</span>
              </button>
            ))}
          </div>
          <CodeEditor key={tab} value={code[tab]} onChange={set(tab)} label={`Code ${tab.toUpperCase()}`} minRows={18} />
        </section>

        <section className="pg-pane card">
          <div className="pg-preview-head">
            <span className="small muted">Aperçu</span>
            <div className="seg" role="group" aria-label="Taille d’écran">
              {[['mobile', Smartphone, 'Mobile'], ['tablet', Tablet, 'Tablette'], ['full', Monitor, 'Pleine largeur']].map(([id, I, l]) => (
                <button key={id} className={device === id ? 'on' : ''} onClick={() => setDevice(id)} aria-pressed={device === id} title={l} aria-label={l}><I /></button>
              ))}
            </div>
          </div>
          <div className="pg-stage">
            <iframe ref={frame} title="Aperçu du code" sandbox="allow-scripts allow-modals" srcDoc={doc} style={{ width: widths[device], maxWidth: '100%' }} />
          </div>
          <div className="console">
            <div className="console-head"><span>Console</span>{logs.length > 0 && <button className="btn btn-ghost btn-sm" onClick={() => setLogs([])}><Trash2 />Effacer</button>}</div>
            <div className="console-body">
              {logs.length === 0 ? <span className="faint">Les console.log() de votre JavaScript s’afficheront ici.</span>
                : logs.map((l) => <div key={l.id} className={'log log-' + l.type}>› {l.text}</div>)}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
