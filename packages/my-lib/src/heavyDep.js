// Simulates a large dependency (~100 KB) that should be tree-shaken away
// when not imported by the consumer.

export const HEAVY_MARKER = 'HEAVY_DEP_INCLUDED';

// Pad with unique strings so the output is clearly visible in the bundle
export const heavyPayload = {
  a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. '.repeat(200),
  b: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. '.repeat(200),
  c: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco. '.repeat(200),
  d: 'Duis aute irure dolor in reprehenderit in voluptate velit esse. '.repeat(200),
  e: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa. '.repeat(200),
};

export class HeavyService {
  constructor() {
    this.data = heavyPayload;
  }

  process() {
    return this.data.a + this.data.b;
  }
}
