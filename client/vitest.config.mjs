/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // Optional: if you want global APIs like describe, test, etc.
    environment: 'jsdom',
  },
});
