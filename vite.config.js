import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
  plugins: [react()],
  build: { outDir: 'dist', assetsInlineLimit: 4096 },
});
