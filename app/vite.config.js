import { defineConfig } from 'vite';

// Bug repro: Two entries import from the same barrel.
// main.js only uses formatEndpoint (a pure re-export).
// heavy-consumer.js uses createService (an own export that imports heavyDep).
//
// Expected: main.js should NOT pull in heavyDep.
// Actual: Rolldown creates a shared chunk with both heavy and light code,
// and main.js statically imports it.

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
});
