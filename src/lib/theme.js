// Thème clair / sombre, mémorisé dans le navigateur (le script en tête de page l'applique avant l'affichage).
import { useEffect, useState } from 'react';
const KEY = 'devhub-theme';
const read = () => (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export function useTheme() {
  const [theme, setTheme] = useState('light');
  useEffect(() => setTheme(read()), []);
  const toggle = () => {
    const next = read() === 'dark' ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem(KEY, next); } catch { /* navigation privée */ }
    setTheme(next);
  };
  return [theme, toggle];
}
