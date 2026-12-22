import {defineConfig, type Plugin} from 'vite'
import react from '@vitejs/plugin-react';
import path from 'path';
import {readFileSync} from 'node:fs';
import fs from 'fs';

const pkg = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf-8')
);

function copyIndexTo404(): Plugin {
  return {
    name: 'copy-index-to-404',
    closeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist')
      const indexHtml = path.join(distDir, 'index.html')
      const notFoundHtml = path.join(distDir, '404.html')

      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, notFoundHtml)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), copyIndexTo404()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  base: '/PokeUbel/',
  server: {
    host: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src') // Alias '@' für das 'src'-Verzeichnis
    }
  }

})
