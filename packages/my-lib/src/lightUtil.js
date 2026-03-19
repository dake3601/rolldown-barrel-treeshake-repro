// A lightweight utility with zero dependency on heavyDep.
// Consumers that import only this should NOT pull in heavyDep.

export const LIGHT_MARKER = 'LIGHT_UTIL_INCLUDED';

export function formatEndpoint(base, path) {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
