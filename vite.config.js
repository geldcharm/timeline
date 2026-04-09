import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// When deployed to GitHub Pages the app lives at
// https://<user>.github.io/timeline/ so assets need a matching base path.
// Local dev still uses '/'.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/timeline/' : '/',
  server: {
    host: true,
    port: 5173
  }
}));
