import { defineConfig } from 'vitest/config';

const srcUrl = new URL('./src', import.meta.url).pathname;

export default defineConfig({
  resolve: {
    alias: {
      '@': srcUrl,
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5174,
    fs: {
      // shared/questions.json lives one level above the game folder
      allow: ['..'],
    },
    proxy: {
      '/api': 'http://127.0.0.1:8017',
    },
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
});
