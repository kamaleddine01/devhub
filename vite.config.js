import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Deux sorties :
//  • npm run build        → site en ligne pour Vercel (dist/) : fichiers séparés mis en cache, vraies adresses, pages pré-générées.
//  • npm run build:single → un seul fichier (dist-single/index.html) pour l'aperçu dans Claude.
// Réglages du site en ligne, écrits ici (et pas seulement dans .env.site) : les fichiers qui commencent par un point
// sont cachés sous Windows et se perdent facilement lors d'un envoi sur GitHub.
const SITE = { VITE_ROUTER: 'path', VITE_SITE_URL: 'https://developperhub.vercel.app' };

export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  define: mode === 'site'
    ? Object.fromEntries(Object.entries(SITE).map(([k, v]) => [`import.meta.env.${k}`, JSON.stringify(process.env[k] || v)]))
    : {},
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    rollupOptions: mode === 'single' || isSsrBuild ? {} : {
      output: { manualChunks: { react: ['react', 'react-dom'], icons: ['lucide-react'] } },
    },
  },
}));
