// BARREL FILE with mixed own exports and re-exports.
//
// This barrel has an "own export" (createService) that imports HeavyService
// from heavyDep.js. It also re-exports formatEndpoint from lightUtil.js.
//
// The bug: Rolldown includes heavyDep.js in the bundle even when the consumer
// only imports formatEndpoint (the pure re-export), because the barrel has
// an own export that uses a value import from heavyDep.

import { HeavyService } from './heavyDep.js';

// Own export — factory function defined inline in the barrel
export const createService = () => new HeavyService();

// Pure re-exports — these have no dependency on heavyDep
export { formatEndpoint, LIGHT_MARKER } from './lightUtil.js';
