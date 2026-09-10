import { writeFileSync } from 'node:fs';

const raw = (process.env.API_URL || '').trim().replace(/\/$/, '');
const apiUrl = !raw ? '/api' : raw.endsWith('/api') ? raw : `${raw}/api`;

writeFileSync('public/env.js', `window.__PA_API_URL__ = ${JSON.stringify(apiUrl)};\n`);
console.log(`ProcheArtisan API URL: ${apiUrl}`);
