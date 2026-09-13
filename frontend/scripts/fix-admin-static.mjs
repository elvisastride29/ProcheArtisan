import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/app/features/admin/templates');

function read(name) {
  return fs.readFileSync(path.join(root, name), 'utf8');
}
function write(name, html) {
  fs.writeFileSync(path.join(root, name), html);
  console.log('patched', name);
}
function replaceBetween(html, start, end, inner) {
  const i = html.indexOf(start);
  if (i < 0) throw new Error('start not found: ' + start.slice(0, 80));
  const j = html.indexOf(end, i + start.length);
  if (j < 0) throw new Error('end not found after ' + start.slice(0, 80));
  return html.slice(0, i + start.length) + inner + html.slice(j);
}
function hideClass(html, needle) {
  if (!html.includes(needle)) {
    console.warn('skip hide', needle.slice(0, 60));
    return html;
  }
  return html.replace(needle, needle.replace('class="', 'class="hidden '));
}

/* ---------------- dashboard ---------------- */
{
  let h = read('dashboard.html');
  h = replaceBetween(
    h,
    '<tbody class="divide-y divide-surface-container-high/60">',
    '</tbody>',
    `
@for (r of flaggedReviews; track r.id) {
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="py-sm px-sm max-w-xs">
<div class="flex items-center gap-xxs text-amber-500 mb-xxs">
<span class="material-symbols-outlined text-sm">star</span>
<span class="font-bold text-xs">{{ r.rating }} / 5</span>
</div>
<p class="font-caption text-caption text-on-surface font-medium italic line-clamp-2">{{ r.comment || 'Sans commentaire' }}</p>
</td>
<td class="py-sm px-sm">
<div class="font-label-sm text-label-sm font-bold text-on-surface">{{ r.service_request?.artisan_profile?.display_name || 'Artisan' }}</div>
<span class="font-caption text-caption text-secondary">{{ r.service_request?.title || 'Demande' }}</span>
</td>
<td class="py-sm px-sm">
<div class="font-label-sm text-label-sm text-on-surface font-semibold">{{ r.author_name || 'Client' }}</div>
</td>
<td class="py-sm px-sm text-right">
<a class="px-sm py-xxs rounded bg-error text-on-error hover:bg-red-700 font-label-sm text-label-sm font-bold transition-colors shadow-xs" routerLink="/admin/reviews">Traiter</a>
</td>
</tr>
} @empty {
<tr><td class="py-sm px-sm text-secondary" colspan="4">Aucun avis masqué pour le moment.</td></tr>
}
`,
  );
  h = h.replace("Consulter l'ensemble des 4 520 avis", 'Consulter tous les avis');
  const feedIdx = h.indexOf('Activité Récente en Direct');
  const space = h.indexOf('<div class="space-y-sm">', feedIdx);
  const arch = h.indexOf('<!-- 9. ARCHITECTURE');
  if (space < 0 || arch < 0) throw new Error('dashboard feed/arch not found');
  h =
    h.slice(0, space) +
    `<div class="space-y-sm">
@for (r of recentRequests; track r.id) {
<div class="flex items-start gap-sm p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div class="p-xs rounded-full bg-tertiary-container/20 text-tertiary mt-xxs shrink-0">
<span class="material-symbols-outlined text-lg">assignment</span>
</div>
<div class="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-xs">
<div>
<div class="font-label-md text-label-md font-bold text-on-surface">{{ r.title }}</div>
<p class="font-caption text-caption text-secondary">
{{ r.client_name_snapshot || 'Client' }} · {{ r.artisan_profile?.display_name || 'Artisan' }} · {{ statusLabel(r.status) }} · {{ r.city }}
</p>
</div>
<a class="font-caption text-caption text-primary font-bold shrink-0" [routerLink]="['/admin/requests', r.id]">{{ r.created_at | date:'d MMM y HH:mm' }}</a>
</div>
</div>
} @empty {
<p class="font-caption text-caption text-secondary">Aucune demande récente.</p>
}
</div>
</section>
` +
    h.slice(arch);
  h = h.replace(
    '<div class="bg-surface-container rounded-xl p-lg shadow-sm border border-surface-container-high">\n<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-md mb-md pb-md bg-surface-container-lowest/70 -mx-lg -mt-lg p-lg rounded-t-xl border-b border-surface-container-high">',
    '<div class="hidden bg-surface-container rounded-xl p-lg shadow-sm border border-surface-container-high">\n<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-md mb-md pb-md bg-surface-container-lowest/70 -mx-lg -mt-lg p-lg rounded-t-xl border-b border-surface-container-high">',
  );
  write('dashboard.html', h);
}

/* ---------------- hide QA switchers ---------------- */
{
  let h = read('clients.html');
  h = hideClass(h, '<div class="flex flex-wrap items-center justify-between gap-sm pb-xs">');
  write('clients.html', h);
}
{
  let h = read('requests.html');
  h = hideClass(h, '<div class="flex items-center p-xxs rounded-xl bg-surface-container-high shadow-inner text-label-sm font-label-sm">');
  write('requests.html', h);
}
{
  let h = read('statistics.html');
  h = hideClass(h, '<div class="flex items-center gap-xs p-xxs bg-surface-container-high rounded-lg self-end md:self-auto">');
  write('statistics.html', h);
}
{
  let h = read('requestDetail.html');
  h = hideClass(h, '<div class="flex items-center gap-xs">\n<span class="font-caption text-caption text-secondary uppercase hidden md:inline">Mode simulation :</span>');
  write('requestDetail.html', h);
}
{
  let h = read('artisansPending.html');
  h = hideClass(h, '<div class="flex flex-wrap items-center gap-xs flex-shrink-0">');
  write('artisansPending.html', h);
}
{
  let h = read('artisansSuspended.html');
  h = hideClass(h, '<div class="flex items-center gap-xxs bg-surface-container-low p-xxs rounded-lg self-start lg:self-auto flex-wrap">');
  write('artisansSuspended.html', h);
}
{
  let h = read('reviews.html');
  h = hideClass(h, '<div class="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80 text-[11px] font-medium text-slate-600">');
  write('reviews.html', h);
}
{
  let h = read('subscriptions.html');
  h = hideClass(h, '<div class="inline-flex rounded-lg p-0.5 bg-slate-100 border border-slate-200 text-xs font-medium text-slate-600">');
  write('subscriptions.html', h);
}
{
  let h = read('services.html');
  h = hideClass(h, '<div class="inline-flex p-xxs rounded-lg bg-surface-container gap-xxs">');
  write('services.html', h);
}
{
  let h = read('categories.html');
  h = hideClass(h, '<div class="flex items-center gap-xs">\n<button class="px-md py-xs font-label-md text-label-md rounded-t-lg bg-surface-container-lowest text-primary font-bold shadow-sm flex items-center gap-xs" id="tab-real">');
  write('categories.html', h);
}

console.log('ok');
