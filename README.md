# Rolldown Barrel Tree-Shaking Bug

When a barrel file mixes **own exports** (`import X; export const y = ...`) with **pure re-exports** (`export { z } from './z'`), and multiple entries import from it, Rolldown puts the entire barrel into a shared chunk — including heavy dependencies only one entry needs.

## Reproduce

```bash
npm install
npm run build       # Bug: main.js pulls in heavyDep via shared chunk
npm run check       # ❌ TREE-SHAKING FAILED

npm run build:fixed # Workaround: alias barrel to pure re-export version
npm run check       # ✅ TREE-SHAKING PASSED
```

## Workaround

Extract own exports to separate files so the barrel is pure re-exports only. See `index.js` vs `index-fixed.js` in `packages/my-lib/src/`.

## Versions

- Vite 8.0.0-beta.10 (Rolldown rc.1) — bug present
- Vite 8.0.1 (Rolldown rc.10) — bug present
- Vite 7.3.1 (Rollup) - bug not present
