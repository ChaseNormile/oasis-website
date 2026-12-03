import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths allow this app to work at a GitHub Pages project URL.
  base: './',
  plugins: [react()],
});
