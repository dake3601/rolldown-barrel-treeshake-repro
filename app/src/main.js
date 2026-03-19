// Entry A: imports ONLY formatEndpoint from the barrel.
// Expected: heavyDep should NOT appear in this entry's chunk.

import { formatEndpoint } from 'my-lib';

const url = formatEndpoint('https://api.example.com', '/v1/sessions');
document.getElementById('app').textContent = url;
