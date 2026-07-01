import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import devtools from 'solid-devtools/vite';

export default defineConfig({
  // Served from a GitHub Pages project subpath in production:
  //   https://andreievg.github.io/learn-solidjs/
  // In dev (`vite`), base stays "/" so localhost works normally.
  base: process.env.NODE_ENV === 'production' ? '/learn-solidjs/' : '/',
  plugins: [devtools(), solidPlugin()],
  server: {
    port: 3000,
  },
  build: {
    target: 'esnext',
  },
});
