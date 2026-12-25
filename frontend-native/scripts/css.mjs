// Génère tokens.css depuis la palette Tailwind (source unique), puis compile app.css.
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import config from '../tailwind.config.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const flat = (colors, prefix = '') =>
  Object.entries(colors).flatMap(([name, value]) => {
    const key = name === 'DEFAULT' ? prefix : [prefix, name].filter(Boolean).join('-');
    return typeof value === 'string' ? [`  --pa-${key}: ${value};`] : flat(value, key);
  });

writeFileSync(
  `${root}styles/tokens.css`,
  `/* Généré par scripts/css.mjs : ne pas modifier. */\n:root {\n${flat(config.theme.extend.colors).join('\n')}\n  --pa-font: 'Plus Jakarta Sans', sans-serif;\n  --pa-radius: 0.5rem;\n  --pa-shadow: 0 1px 8px rgb(0 0 0 / 0.06);\n}\n`,
);

const cli = createRequire(import.meta.url).resolve('tailwindcss/lib/cli.js');
const args = [cli, '-c', 'tailwind.config.js', '-i', 'styles/main.css', '-o', 'styles/app.css', '--minify'];
if (process.argv.includes('--watch')) args.push('--watch');
const result = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
process.exit(result.status ?? 1);
