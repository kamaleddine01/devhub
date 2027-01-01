import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Deux sorties :
//  • npm run build        → site en ligne pour Vercel (dist/) : fichiers séparés mis en cache, vraies adresses, pages pré-générées.
//  • npm run build:single → un seul fichier (dist-single/index.html) pour l'aperçu dans Claude.
export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    rollupOptions: mode === 'single' || isSsrBuild ? {} : {
      output: { manualChunks: { react: ['react', 'react-dom'], icons: ['lucide-react'] } },
    },
  },
}));
