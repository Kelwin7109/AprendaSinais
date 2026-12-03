import { defineConfig } from 'vite';

export default defineConfig({
  // Vercel serves this app from the domain root. Override only when deploying
  // under a path, for example VITE_BASE_PATH=/AprendaSinais/ on GitHub Pages.
  base: process.env.VITE_BASE_PATH || '/',
});
