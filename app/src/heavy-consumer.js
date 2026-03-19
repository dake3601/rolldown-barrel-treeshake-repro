// Entry B: imports createService (the heavy export) from the barrel.
// This entry legitimately needs heavyDep. Rolldown should chunk-split
// the shared barrel, but the heavy dependency should only appear
// in chunks reachable from this entry — NOT from main.js.

import { createService } from 'my-lib';

const svc = createService();
console.log(svc.process());
