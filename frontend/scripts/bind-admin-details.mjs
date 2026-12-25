import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/app/features/admin/templates');

function wrapMain(file, cond) {
  let html = fs.readFileSync(path.join(dir, file), 'utf8');
  if (html.includes(`@if (${cond})`)) {
    console.log('already wrapped', file);
    return;
  }
  const firstNl = html.indexOf('\n');
  html = `${html.slice(0, firstNl + 1)}@if (${cond}) {\n${html.slice(firstNl + 1)}`;
  html = html.replace(
    '</main>',
    `} @else if (error) {\n<p class="p-lg text-error">{{ error }}</p>\n} @else {\n<p class="p-lg text-secondary">Chargement…</p>\n}\n</main>`,
  );
  fs.writeFileSync(path.join(dir, file), html);
  console.log('wrapped', file);
}

wrapMain('artisanDetail.html', 'item');
wrapMain('clientDetail.html', 'item');
wrapMain('requestDetail.html', 'item');

let n = fs.readFileSync(path.join(dir, 'notifications.html'), 'utf8');
const start = n.indexOf('          <!-- NOTIFICATION 1:');
const pag = n.indexOf('        <!-- PAGINATION SERVEUR LARAVEL');
if (start !== -1 && pag !== -1) {
  const inner = `
@for (note of items; track note.id) {
          <div class="p-5 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 relative" [class.bg-emerald-50/20]="!note.read_at">
            @if (!note.read_at) {
            <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500"></div>
            }
            <div class="flex items-start gap-4 pl-2">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 shadow-sm">
                <span class="material-symbols-outlined">notifications</span>
              </div>
              <div class="space-y-1">
                <div class="flex items-center gap-2.5 flex-wrap">
                  <span class="text-xs font-bold text-slate-900 tracking-tight">{{ note.title }}</span>
                  <span class="text-xs text-slate-500 font-medium">{{ note.created_at | date:'short' }}</span>
                </div>
                <p class="text-sm font-semibold text-slate-800">{{ note.body }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 pl-14 md:pl-0 shrink-0">
              @if (!note.read_at) {
              <button type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg shadow-sm" (click)="mark(note)">Marquer comme lu</button>
              }
            </div>
          </div>
} @empty {
          <div class="p-8 text-center text-slate-500 text-sm">Aucune notification.</div>
}

`;
  n = n.slice(0, start) + inner + n.slice(pag);
  fs.writeFileSync(path.join(dir, 'notifications.html'), n);
  console.log('notifications list bound');
} else {
  console.log('notifications markers missing', start, pag);
}
