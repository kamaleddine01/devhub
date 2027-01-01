// Illustration du héros : les trois « intercalaires » d'une matière
// (cours, exercices, examens) empilés comme dans un classeur.
export default function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 560 500" role="img" aria-label="Illustration : une fiche de cours, un éditeur de code et une copie d’examen empilés">
      <defs>
        <linearGradient id="ha-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e7ecff" /><stop offset="1" stopColor="#f6f1ff" />
        </linearGradient>
        <filter id="ha-sh" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#0c1636" floodOpacity=".16" />
        </filter>
        <pattern id="ha-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#c9d2f5" /></pattern>
      </defs>
      <circle cx="300" cy="250" r="220" fill="url(#ha-bg)" />
      <rect x="40" y="40" width="160" height="120" fill="url(#ha-dots)" opacity=".8" />
      <rect x="400" y="360" width="140" height="110" fill="url(#ha-dots)" opacity=".8" />

      {/* Copie d'examen */}
      <g className="ha-float-3" transform="rotate(7 420 170)" filter="url(#ha-sh)">
        <rect x="318" y="58" width="200" height="250" rx="16" fill="#fff" />
        <rect x="318" y="58" width="200" height="44" rx="16" fill="#fff4f8" />
        <rect x="334" y="74" width="66" height="14" rx="7" fill="#c2418f" />
        <text x="367" y="85" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff" fontFamily="Plus Jakarta Sans, sans-serif">EFM 2025</text>
        {[124, 166, 208, 250].map((y, i) => (
          <g key={y}>
            <circle cx="344" cy={y} r="9" fill={i < 2 ? '#12805c' : '#fff'} stroke={i < 2 ? 'none' : '#d6dbe8'} strokeWidth="2" />
            {i < 2 && <path d={`M339 ${y} l3.5 3.5 6-6.5`} stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
            <rect x="362" y={y - 8} width={[118, 96, 130, 84][i]} height="7" rx="3.5" fill="#dfe3ee" />
            <rect x="362" y={y + 3} width={[80, 110, 70, 100][i]} height="6" rx="3" fill="#eef0f6" />
          </g>
        ))}
        <text x="500" y="292" textAnchor="end" fontSize="20" fontWeight="800" fill="#c2418f" fontFamily="Plus Jakarta Sans, sans-serif">17/20</text>
      </g>

      {/* Éditeur de code */}
      <g className="ha-float-2" transform="rotate(-4 250 260)" filter="url(#ha-sh)">
        <rect x="150" y="150" width="250" height="190" rx="16" fill="#0f172e" />
        <circle cx="172" cy="172" r="5" fill="#ff6b6b" /><circle cx="188" cy="172" r="5" fill="#ffc861" /><circle cx="204" cy="172" r="5" fill="#4bd39a" />
        <text x="384" y="176" textAnchor="end" fontSize="10" fill="#8f9bbd" fontFamily="JetBrains Mono, monospace">exercice.py</text>
        {[
          [[166, 34, '#b6a6ff'], [206, 70, '#7fd3ff'], [282, 20, '#e3e8f7']],
          [[186, 22, '#b6a6ff'], [214, 40, '#e3e8f7'], [260, 60, '#8fe3b0']],
          [[206, 50, '#7fd3ff'], [262, 30, '#e3e8f7']],
          [[186, 46, '#b6a6ff'], [238, 26, '#ffc07a']],
          [[166, 60, '#6c7899']],
          [[166, 40, '#7fd3ff'], [212, 90, '#8fe3b0']],
        ].map((line, i) => line.map(([x, w, c], j) => <rect key={i + '-' + j} x={x} y={198 + i * 21} width={w} height="8" rx="4" fill={c} opacity=".9" />))}
        <rect x="166" y="320" width="64" height="8" rx="4" fill="#4bd39a" opacity=".5" />
      </g>

      {/* Fiche de cours */}
      <g className="ha-float-1" filter="url(#ha-sh)">
        <rect x="56" y="228" width="236" height="216" rx="18" fill="#fff" />
        <rect x="76" y="250" width="40" height="40" rx="11" fill="#2f4bdb" />
        <path d="M88 262h16M88 270h16M88 278h10" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        <text x="128" y="264" fontSize="10.5" fontWeight="600" fill="#8d97ad" fontFamily="Plus Jakarta Sans, sans-serif">Chapitre 4</text>
        <text x="128" y="283" fontSize="16" fontWeight="800" fill="#0c1636" fontFamily="Plus Jakarta Sans, sans-serif">Les boucles</text>
        <rect x="76" y="306" width="196" height="8" rx="4" fill="#eef0f6" />
        <rect x="76" y="306" width="128" height="8" rx="4" fill="#2f4bdb" />
        {['Leçon', 'Fiche résumé', 'Exemple commenté'].map((t, i) => (
          <g key={t}>
            <rect x="76" y={330 + i * 34} width="196" height="26" rx="8" fill={i === 0 ? '#eef1ff' : '#f6f7fb'} />
            <circle cx="91" cy={343 + i * 34} r="5" fill={['#2f4bdb', '#0f8a5f', '#6d4cdb'][i]} />
            <text x="104" y={347 + i * 34} fontSize="11" fontWeight="600" fill="#2b3655" fontFamily="Plus Jakarta Sans, sans-serif">{t}</text>
          </g>
        ))}
      </g>

      {/* Étiquettes */}
      <g className="ha-float-2" filter="url(#ha-sh)">
        <rect x="236" y="410" width="124" height="38" rx="19" fill="#fff" />
        <circle cx="258" cy="429" r="9" fill="#f2a81d" />
        <path d="M254 429l3 3 5-6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="274" y="433" fontSize="12" fontWeight="700" fill="#0c1636" fontFamily="Plus Jakarta Sans, sans-serif">Corrigé</text>
      </g>
      <g className="ha-float-3" filter="url(#ha-sh)">
        <rect x="70" y="150" width="112" height="38" rx="19" fill="#fff" />
        <circle cx="92" cy="169" r="9" fill="#0e9384" />
        <text x="108" y="173" fontSize="12" fontWeight="700" fill="#0c1636" fontFamily="Plus Jakarta Sans, sans-serif">14 matières</text>
      </g>
    </svg>
  );
}
