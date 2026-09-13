import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/app/features/admin/templates');
const read = (n) => fs.readFileSync(path.join(root, n), 'utf8');
const write = (n, h) => {
  fs.writeFileSync(path.join(root, n), h);
  console.log('patched', n);
};
function replaceBetween(html, start, end, inner) {
  const i = html.indexOf(start);
  if (i < 0) throw new Error('start not found: ' + start.slice(0, 90));
  const j = html.indexOf(end, i + start.length);
  if (j < 0) throw new Error('end not found: ' + end.slice(0, 40));
  return html.slice(0, i + start.length) + inner + html.slice(j);
}

/* request detail */
{
  let h = read('requestDetail.html');
  h = h.replace(
    '<button class="inline-flex items-center gap-xs px-sm py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-all font-label-md text-label-md">\n<span class="material-symbols-outlined text-lg">picture_as_pdf</span>\n<span class="">Exporter (PDF)</span>\n</button>',
    '<button type="button" class="inline-flex items-center gap-xs px-sm py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-all font-label-md text-label-md" (click)="printPage()">\n<span class="material-symbols-outlined text-lg">picture_as_pdf</span>\n<span class="">Exporter (PDF)</span>\n</button>',
  );
  h = h.replace(
    '<button class="inline-flex items-center gap-xs px-sm py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-all font-label-md text-label-md" id="copy-btn">',
    '<button type="button" class="inline-flex items-center gap-xs px-sm py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-all font-label-md text-label-md" id="copy-btn" (click)="copyLink()">',
  );
  h = h.replace(
    '<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-md bg-error-container text-on-error-container font-caption text-caption font-semibold" id="badge-urgency">',
    '<span class="hidden inline-flex items-center gap-xxs px-xs py-xxs rounded-md bg-error-container text-on-error-container font-caption text-caption font-semibold" id="badge-urgency">',
  );
  h = h.replace('Sèdjro Dossou', '{{ item.client_name_snapshot || "Client" }}');
  h = h.replace('Sèdjro Dossou', '{{ item.client_name_snapshot || "Client" }}');
  h = h.replace('Codjo Mensah', '{{ artisanName() }}');
  h = h.replace('Codjo Mensah', '{{ artisanName() }}');
  h = h.replace('+229 97 44 12 00', '{{ item.client_phone_snapshot || "—" }}');
  h = h.replace('sedjro.dossou&#64;gmail.com', '{{ item.client_email_snapshot || "—" }}');
  h = h.replace('Abomey-Calavi (Godomey)', '{{ place() }}');
  write('requestDetail.html', h);
}

/* client detail */
{
  let h = read('clientDetail.html');
  h = h.replace(
    '<div class="relative inline-block text-left">\n<select class="text-caption font-label-sm bg-surface-container-lowest text-on-surface-variant py-xxs px-xs rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer" id="stateSwitchSelect">',
    '<div class="hidden relative inline-block text-left">\n<select class="text-caption font-label-sm bg-surface-container-lowest text-on-surface-variant py-xxs px-xs rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer" id="stateSwitchSelect">',
  );
  h = replaceBetween(
    h,
    '<tbody class="font-body-sm text-body-sm divide-y divide-surface-container" id="demandesTableBody">',
    '</tbody>',
    `
@for (r of requests; track r.id) {
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="p-sm">
<div class="font-mono font-semibold text-on-surface">#DEM-{{ r.id }}</div>
<div class="text-secondary text-caption">{{ r.title }}</div>
</td>
<td class="p-sm">
<div class="font-semibold text-on-surface">{{ r.artisan_profile?.display_name || 'Artisan' }}</div>
<span class="text-caption text-secondary">{{ r.service?.name }}</span>
</td>
<td class="p-sm">
<div class="text-on-surface">{{ r.created_at | date:'d MMM y' }}</div>
<div class="text-caption text-secondary">{{ r.city }}</div>
</td>
<td class="p-sm">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container-high text-on-surface font-caption font-semibold">{{ requestLabel(r.status) }}</span>
</td>
<td class="p-sm font-semibold text-on-surface">—</td>
<td class="p-sm text-right">
<a class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary font-label-sm text-label-sm transition-colors" [routerLink]="['/admin/requests', r.id]">Voir</a>
</td>
</tr>
} @empty {
<tr><td class="p-sm text-secondary" colspan="6">Aucune demande.</td></tr>
}
`,
  );
  h = h.replace('Amina K. Bio', '{{ fullName() }}');
  h = h.replace('Consulter toutes ses demandes (12)', 'Consulter toutes ses demandes ({{ requestsCount }})');
  h = h.replace('Examiner ses avis rédigés (4)', 'Examiner ses avis rédigés ({{ reviewsCount }})');
  write('clientDetail.html', h);
}

/* settings */
{
  let h = read('settings.html');
  h = h.replace(
    '<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest text-secondary font-label-md text-label-md shadow-sm hover:bg-surface-container hover:text-on-surface transition-colors" id="btn-reset" type="button">',
    '<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest text-secondary font-label-md text-label-md shadow-sm hover:bg-surface-container hover:text-on-surface transition-colors" id="btn-reset" type="button" (click)="reset()">',
  );
  h = h.replace(
    '<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold hover:bg-surface-container-high transition-colors self-start sm:self-auto" id="btn-clear-cache" type="button">',
    '<button class="hidden inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold hover:bg-surface-container-high transition-colors self-start sm:self-auto" id="btn-clear-cache" type="button">',
  );
  write('settings.html', h);
}

/* security */
{
  let h = read('security.html');
  h = h.replace(
    '<div class="lg:col-span-5 flex flex-col space-y-xl">',
    '<div class="hidden lg:col-span-5 flex flex-col space-y-xl">',
  );
  write('security.html', h);
}

/* notifications chips */
{
  let h = read('notifications.html');
  h = h.replace(
    `<button class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium shrink-0 transition-colors">
              Artisans en attente (2)
            </button>
            <button class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium shrink-0 transition-colors">
              Signalements avis (3)
            </button>
            <button class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium shrink-0 transition-colors">
              Abonnements expirés (4)
            </button>`,
    `<button type="button" class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium shrink-0 transition-colors" (click)="typeFilter='artisan'; onFilterChange()">Artisans</button>
            <button type="button" class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium shrink-0 transition-colors" (click)="typeFilter='review'; onFilterChange()">Avis</button>
            <button type="button" class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium shrink-0 transition-colors" (click)="typeFilter='subscription'; onFilterChange()">Abonnements</button>
            <button type="button" class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium shrink-0 transition-colors" (click)="typeFilter=''; onFilterChange()">Tous types</button>`,
  );
  write('notifications.html', h);
}

/* statistics top artisans */
{
  let h = read('statistics.html');
  const start = h.indexOf('<tbody');
  const top = h.indexOf('Top Artisans les plus sollicités');
  const tbody = h.indexOf('<tbody', top);
  const tend = h.indexOf('</tbody>', tbody);
  if (tbody > 0 && tend > 0) {
    h =
      h.slice(0, tbody) +
      `<tbody>
@for (a of topArtisans(); track a.id) {
<tr class="border-t border-surface-container-high">
<td class="py-sm px-sm">
<div class="flex items-center gap-sm">
<div class="w-9 h-9 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center">{{ artisanInitial(a) }}</div>
<div>
<div class="font-label-md font-bold">{{ a.display_name }}</div>
<div class="font-caption text-caption text-secondary">{{ a.category?.name || '—' }}</div>
</div>
</div>
</td>
<td class="py-sm px-xs text-center">{{ a.reviews_count }}</td>
<td class="py-sm px-xs text-center">{{ a.reviews_count }}</td>
<td class="py-sm px-xs text-center">{{ a.rating_average }}</td>
<td class="py-sm px-sm text-right">
<a class="text-primary font-label-sm font-bold" [routerLink]="['/admin/artisans', a.id]">Fiche</a>
</td>
</tr>
} @empty {
<tr><td class="py-sm px-sm text-secondary" colspan="5">Aucun artisan.</td></tr>
}
</tbody>` +
      h.slice(tend + '</tbody>'.length);
  }
  write('statistics.html', h);
}

console.log('ok2');
