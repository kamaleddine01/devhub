// Bloc « Python exécutable » : modifier le code, fournir les saisies (input) et voir le résultat.
import { useState } from 'react';
import { Play, Loader2, RotateCcw, Keyboard } from 'lucide-react';
import CodeEditor from './CodeEditor.jsx';
import { runPython } from '../../lib/pyodide.js';

export default function PyRunner({ code: initial, onClose, standalone = false }) {
  const [code, setCode] = useState(initial);
  const needsInput = /\binput\s*\(/.test(code);
  const [stdin, setStdin] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | running
  const [res, setRes] = useState(null);

  const run = async () => {
    setStatus('running'); setRes(null);
    const r = await runPython(code, stdin, setStatus);
    setRes(r); setStatus('idle');
  };

  return (
    <div className={'pyrunner' + (standalone ? ' standalone' : '')}>
      <CodeEditor value={code} onChange={setCode} label="Code Python" minRows={Math.min(14, Math.max(4, code.split('\n').length))} indent="    " />
      {needsInput && (
        <label className="py-stdin">
          <span><Keyboard />Saisies pour <code>input()</code> — une par ligne</span>
          <textarea className="input" rows={2} value={stdin} onChange={(e) => setStdin(e.target.value)} placeholder={'17\n5'} spellCheck={false} />
        </label>
      )}
      <div className="py-actions">
        <button className="btn btn-primary btn-sm" onClick={run} disabled={status !== 'idle'}>
          {status === 'idle' ? <Play /> : <Loader2 className="spin" />}
          {status === 'loading' ? 'Chargement de Python…' : status === 'running' ? 'Exécution…' : 'Exécuter'}
        </button>
        {code !== initial && <button className="btn btn-ghost btn-sm" onClick={() => setCode(initial)}><RotateCcw />Code d’origine</button>}
        {onClose && <button className="btn btn-ghost btn-sm" onClick={onClose}>Fermer</button>}
        {status === 'loading' && <span className="tiny faint">Le premier lancement télécharge Python (~10 Mo), ensuite c’est instantané.</span>}
      </div>
      {res && (
        <div className={'py-out' + (res.ok ? '' : ' err')} role="status">
          <div className="py-out-head"><span>{res.ok ? 'Résultat' : 'Erreur'}</span>{res.ms > 0 && <span>{res.ms} ms</span>}</div>
          <pre>{res.out}{res.err && (res.out ? '\n' : '') + res.err}{!res.out && !res.err ? '(aucun affichage)' : ''}</pre>
        </div>
      )}
    </div>
  );
}
