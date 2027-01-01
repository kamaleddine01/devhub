import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { MODE } from './lib/router.js';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';

createRoot(document.getElementById('root')).render(<App />);

// Lecture hors ligne (site en ligne uniquement)
if (MODE === 'path' && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
