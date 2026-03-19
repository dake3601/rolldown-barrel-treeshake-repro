// Factory function extracted to its own file (the fix).
// Moving own exports out of the barrel makes it a pure re-export barrel,
// which Rolldown can tree-shake correctly per-entry.

import { HeavyService } from './heavyDep.js';

export const createService = () => new HeavyService();
