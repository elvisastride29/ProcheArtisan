// Assemble dist/ : modules ES servis tels quels, CSS compilé, URL de l'API injectée (API_URL).
import { spawnSync } from 'node:child_process';
import { cpSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const css = spawnSync(process.execPath, [`${root}scripts/css.mjs`], { stdio: 'inherit' });
if (css.status !== 0) process.exit(css.status ?? 1);

rmSync(`${root}dist`, { recursive: true, force: true });
for (const [from, to] of [['index.html', 'index.html'], ['src', 'src'], ['assets', 'assets'], ['public', ''], ['styles/app.css', 'styles/app.css']]) {
  cpSync(`${root}${from}`, `${root}dist/${to}`, { recursive: true });
}

const raw = (process.env.API_URL || '').trim().replace(/\/$/, '');
const apiUrl = !raw ? '/api' : raw.endsWith('/api') ? raw : `${raw}/api`;
writeFileSync(`${root}dist/env.js`, `window.__PA_API_URL__ = ${JSON.stringify(apiUrl)};\n`);
console.log(`dist/ prêt — API : ${apiUrl}`);
