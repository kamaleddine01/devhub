// Exécution de Python dans le navigateur avec Pyodide, dans un Web Worker :
// la page reste fluide et un programme bloqué (boucle infinie) peut être arrêté.
export const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const TIMEOUT = 10000;

const WORKER = `
let py = null;
self.onmessage = async (e) => {
  const { code, stdin, base } = e.data;
  try {
    if (!py) { importScripts(base + 'pyodide.js'); py = await loadPyodide({ indexURL: base }); self.postMessage({ type: 'ready' }); }
    const lines = stdin ? stdin.split('\\n') : [];
    let i = 0, out = '';
    py.setStdout({ batched: (s) => { out += s + '\\n'; } });
    py.setStderr({ batched: (s) => { out += s + '\\n'; } });
    py.setStdin({ stdin: () => (i < lines.length ? lines[i++] : undefined) });
    await py.runPythonAsync(code);
    self.postMessage({ type: 'done', ok: true, out });
  } catch (err) {
    self.postMessage({ type: 'done', ok: false, out: typeof out === 'string' ? out : '', err: String(err && err.message || err) });
  }
};`;

let worker = null;
let ready = false;
function getWorker() {
  if (!worker) {
    worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' })));
    ready = false;
  }
  return worker;
}
export const isPyReady = () => ready;

// Garde la fin utile d'une erreur Python (sans les lignes internes de Pyodide)
function cleanError(msg) {
  const lines = msg.trim().split('\n');
  const start = lines.findIndex((l) => l.includes('File "<exec>"'));
  return (start >= 0 ? ['Traceback (most recent call last):', ...lines.slice(start)] : lines.slice(-4)).join('\n');
}

export function runPython(code, stdin = '', onStatus) {
  return new Promise((resolve) => {
    const w = getWorker();
    const t0 = performance.now();
    if (!ready) onStatus?.('loading');
    const timer = setTimeout(() => {
      w.terminate(); worker = null; ready = false;
      resolve({ ok: false, out: '', err: 'Arrêt : le programme a dépassé 10 secondes (boucle infinie ?).', ms: TIMEOUT });
    }, TIMEOUT + (ready ? 0 : 50000));
    w.onmessage = (e) => {
      if (e.data.type === 'ready') { ready = true; onStatus?.('running'); return; }
      clearTimeout(timer);
      resolve({ ok: e.data.ok, out: e.data.out || '', err: e.data.err ? cleanError(e.data.err) : '', ms: Math.round(performance.now() - t0) });
    };
    w.onerror = () => {
      clearTimeout(timer); w.terminate(); worker = null; ready = false;
      resolve({ ok: false, out: '', err: 'Impossible de charger Python (connexion Internet nécessaire la première fois).', ms: 0 });
    };
    w.postMessage({ code, stdin, base: PYODIDE_BASE });
  });
}
