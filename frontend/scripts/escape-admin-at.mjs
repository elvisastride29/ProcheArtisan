import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/app/features/admin/templates');

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.html'))) {
  const p = path.join(dir, file);
  let html = fs.readFileSync(p, 'utf8');
  const next = html.replace(/@(?!(if|else|for|empty|switch|case|defer)\b)/g, '&#64;');
  if (next !== html) {
    fs.writeFileSync(p, next);
    console.log('escaped @ in', file);
  }
}
