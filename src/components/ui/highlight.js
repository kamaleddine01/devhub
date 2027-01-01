// Coloration syntaxique minimaliste (Python, JS, SQL, CSS, HTML, pseudo-code).
const KW = {
  python: 'def|return|if|elif|else|for|while|in|not|and|or|import|from|as|class|try|except|finally|raise|with|lambda|pass|break|continue|True|False|None|self|print|range|len|input|int|float|str|sum|sorted|round|max|min',
  js: 'const|let|var|function|return|if|else|for|while|of|in|new|class|async|await|try|catch|true|false|null|undefined|document|console|typeof',
  sql: 'SELECT|FROM|WHERE|AND|OR|NOT|ORDER|BY|GROUP|HAVING|LIMIT|INNER|LEFT|RIGHT|JOIN|ON|AS|IS|NULL|COUNT|AVG|SUM|MIN|MAX|ROUND|DESC|ASC|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|LIKE|BETWEEN|IN',
  algo: 'Algorithme|Variables|Variable|Début|Fin|Si|Alors|Sinon|SinonSi|FinSi|Pour|à|Faire|FinPour|TantQue|FinTantQue|Répéter|Jusqu’à|Lire|Écrire|Entier|Réel|Chaîne|Booléen|Caractère|Tableau|de|Fonction|FinFonction|Procédure|Retourner|ET|OU|NON|MOD|DIV|Vrai|Faux|Pas',
  bash: 'git|init|status|add|commit|branch|switch|merge|remote|push|pull',
  php: 'echo|if|else|elseif|foreach|for|while|as|function|return|new|isset|empty|true|false|null|array|endfor|endforeach|require|include',
};
const COMMENT = { php: '\\/\\/[^\\n]*', python: '#[^\\n]*', bash: '#[^\\n]*', js: '\\/\\/[^\\n]*', css: '\\/\\*[\\s\\S]*?\\*\\/', algo: '\\/\\/[^\\n]*', sql: '--[^\\n]*', html: '<!--[\\s\\S]*?-->' };

export function highlight(code, lang) {
  if (lang === 'text') return [code];
  if (lang === 'html') {
    const re = /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z0-9!-]+)|("[^"]*")|(\/?>)/g;
    return tokenize(code, re, ['c', 't', 's', 't']);
  }
  if (lang === 'css') {
    const re = /(\/\*[\s\S]*?\*\/)|("[^"]*")|(-?\d+\.?\d*(?:px|rem|em|%|vh|vw|fr|s|ms)?)|([a-z-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8})|(@[a-z-]+)/g;
    return tokenize(code, re, ['c', 's', 'n', 'f', 'n', 'k']);
  }
  const kw = KW[lang] || KW.python;
  const flags = lang === 'sql' ? 'gi' : 'g';
  const re = new RegExp(`(${COMMENT[lang] || COMMENT.python})|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\`[^\`]*\`)|(\\b\\d+\\.?\\d*\\b)|(?<![\\wÀ-ÿ])(${kw})(?![\\wÀ-ÿ’])|([A-Za-z_]\\w*)(?=\\()`, flags);
  return tokenize(code, re, ['c', 's', 'n', 'k', 'f']);
}

function tokenize(code, re, classes) {
  const out = [];
  let last = 0, m, i = 0;
  while ((m = re.exec(code))) {
    if (m[0] === '') { re.lastIndex++; continue; }
    if (m.index > last) out.push(code.slice(last, m.index));
    const g = m.slice(1).findIndex((x) => x !== undefined);
    out.push({ cls: 'tok-' + classes[g], text: m[0], key: i++ });
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export const langFor = (subject) => ({ python: 'python', poo: 'python', algorithmique: 'algo', javascript: 'js', 'bases-de-donnees': 'sql', 'html-css': 'html', php: 'php' }[subject] || 'text');
