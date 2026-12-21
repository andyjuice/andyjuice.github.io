/**
 * Vite configuration for the Andy Juice portfolio (GitHub Pages user site).
 * `base: '/'` matches https://andyjuice.github.io/ — built output is deployed via Actions.
 */
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  base: '/',
});