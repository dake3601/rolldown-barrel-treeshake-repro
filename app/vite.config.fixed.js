import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Workaround: Use the fixed barrel where own exports have been
// extracted to separate files, making the barrel pure re-exports only.

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'src/main.js',
        'heavy-consumer': 'src/heavy-consumer.js',
      },
    },
    outDir: 'dist',
    minify: false,
  },
  resolve: {
    alias: {
      'my-lib': resolve(import.meta.dirname, '..', 'packages', 'my-lib', 'src', 'index-fixed.js'),
    },
  },
});
