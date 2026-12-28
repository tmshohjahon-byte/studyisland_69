import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const srcUrl = new URL('./src', import.meta.url).pathname;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': srcUrl,
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    fs: {
      // shared/questions.json lives one level above the teacher folder
      allow: ['..'],
    },
    proxy: {
      '/api': 'http://127.0.0.1:8017',
    },
  },
  test: {
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
    environment: 'node',
  },
});
