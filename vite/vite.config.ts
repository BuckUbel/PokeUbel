import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf-8')
);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  base: '/pokeubel/',
  server:{
    host: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src') // Alias '@' für das 'src'-Verzeichnis
    }
  }

})
