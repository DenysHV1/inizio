import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['src/**/tests/**/*.test.{ts,tsx}'],
    clearMocks: true,
    maxWorkers: 4,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'html'],
      include: [
        'src/**/*.tsx',
        'src/features/**/hooks/**/*.ts',
        'src/**/helpers/**/*.ts',
        'src/shared/lib/json.ts',
      ],
      exclude: [
        'src/main.tsx',
        'src/**/index.ts',
        'src/**/tests/**',
        'src/shared/config/**',
      ],
    },
  },
});
