import fs from 'node:fs';

const read = (p) => fs.readFileSync(p, 'utf8');
const write = (p, s) => fs.writeFileSync(p, s);

function replaceBetween(src, startMarker, endMarker, replacement) {
  const start = src.indexOf(startMarker);
  const end = src.indexOf(endMarker, start);
  if (start < 0 || end < 0) {
    throw new Error(`Markers not found: ${startMarker.slice(0, 40)} ... ${endMarker.slice(0, 40)}`);
  }
  return src.slice(0, start) + replacement + src.slice(end);
}

// ---- requestDetail.html ----
{
  let src = read('frontend/src/app/features/admin/templates/requestDetail.html');
  src = replaceBetween(
    src,
    '<h2 class="font-title text-title text-on-surface font-bold">Photos jointes par le client (2)</h2>',
    '<!-- SECTION E: HISTORIQUE & TIMELINE DES ÉVÉNEMENTS -->',
    `<h2 class="font-title text-title text-on-surface font-bold">Photos jointes par le client ({{ item.photo_urls.length }})</h2>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-md">
@for (url of item.photo_urls; track url) {
<div class="group relative flex flex-col rounded-xl overflow-hidden bg-surface-container-low shadow-sm">
<div class="relative h-56 w-full overflow-hidden">
<img alt="Photo jointe à la demande" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" [src]="url">
</div>
<div class="p-sm flex items-center justify-between">
<span class="font-caption text-caption text-secondary">Pièce jointe</span>
<a class="text-primary hover:text-on-primary-fixed-variant font-label-sm text-label-sm inline-flex items-center gap-xxs" [href]="url" target="_blank" rel="noopener">
<span class="material-symbols-outlined text-base">zoom_in</span>
                Agrandir
              </a>
</div>
</div>
} @empty {
<p class="font-body-sm text-secondary sm:col-span-2">Aucune photo jointe à cette demande.</p>
}
</div>
</div>
`,
  );
  src = replaceBetween(
    src,
    '<!-- Vertical Timeline with bespoke connectors (no generic divide-y/border) -->',
    '<!-- RIGHT SIDEBAR COLUMN (5 Cols) -->',
    `<div class="flex flex-col gap-md pl-xs">
@for (ev of timeline(); track $index) {
<div class="flex items-start gap-md">
<div class="flex flex-col items-center">
<div class="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-sm">history</span>
</div>
@if ($index < timeline().length - 1) {
<div class="w-0.5 h-12 bg-surface-container-highest"></div>
}
</div>
<div class="flex flex-col gap-xxs pb-xs">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-semibold">{{ ev.title }}</span>
<span class="font-caption text-caption text-secondary">{{ ev.at | date:'d MMM y HH:mm' }}</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">{{ ev.detail }}</p>
</div>
</div>
} @empty {
<p class="font-body-sm text-secondary">Aucun événement enregistré.</p>
}
</div>
</div>
</div>
`,
  );
  src = src
    .replace('PA-2026-00342', '#DEM-{{ item.id }}')
    .replace('<span class="font-label-md text-label-md text-error font-bold">Urgente</span>', '<span class="font-label-md text-label-md text-on-surface font-bold">{{ label(item.status) }}</span>')
    .replace('<span class="font-label-md text-label-md text-on-surface">12 Mai 2026</span>', '<span class="font-label-md text-label-md text-on-surface">{{ item.created_at | date:\'d MMM y\' }}</span>')
    .replace('<span class="font-label-md text-label-md text-primary font-bold">13 Mai (14h-18h)</span>', '<span class="font-label-md text-label-md text-primary font-bold">{{ item.preferred_date || \'—\' }} {{ item.preferred_time || \'\' }}</span>')
    .replace('            SD\n          </div>', '            {{ (item.client_name_snapshot || \'C\').charAt(0) }}\n          </div>')
    .replace('<span class="font-caption text-caption text-secondary truncate">Particulier résidentiel • Membre depuis Nov 2024</span>', '<span class="font-caption text-caption text-secondary truncate">{{ item.client_email_snapshot || \'Client\' }}</span>')
    .replace('<span class="font-semibold text-on-surface">3 demandes • 2 réalisées</span>', '<span class="font-semibold text-on-surface">{{ item.city }}</span>');

  src = replaceBetween(
    src,
    '<div class="relative shrink-0">\n<img alt="Portrait professionnel de {{ artisanName() }} artisan électricien certifié"',
    '<!-- CARD 4: BLOC AVIS & CLÔTURE (État dynamique) -->',
    `<div class="relative shrink-0">
@if (item.artisan_profile?.photo_url) {
<img [alt]="artisanName()" class="w-16 h-16 rounded-xl object-cover shadow-sm" [src]="item.artisan_profile.photo_url">
} @else {
<div class="w-16 h-16 rounded-xl bg-surface-container-high text-primary font-bold flex items-center justify-center">{{ artisanName().charAt(0) }}</div>
}
</div>
<div class="flex flex-col min-w-0">
<span class="font-title text-title text-on-surface font-bold truncate">{{ artisanName() }}</span>
<span class="font-body-sm text-body-sm text-on-surface-variant font-medium truncate">{{ item.artisan_profile?.verification_status || 'Non assigné' }}</span>
</div>
</div>
<div class="flex flex-col gap-xs pt-xs">
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs text-on-surface">
<span class="material-symbols-outlined text-primary text-base">phone</span>
<span class="font-body-sm text-body-sm font-medium">{{ item.artisan_profile?.contact_phone || '—' }}</span>
</div>
</div>
</div>
<a class="w-full inline-flex items-center justify-center gap-xs py-xs rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md font-semibold" [routerLink]="item.artisan_profile ? ['/admin/artisans', item.artisan_profile.id] : ['/admin/artisans']">
<span>Consulter le profil artisan</span>
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
`,
  );

  src = replaceBetween(
    src,
    '<div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xs text-secondary font-body-sm text-body-sm" id="review-empty-state">',
    '<!-- Hidden by default, populated when mode = completed -->',
    `@if (item.review) {
<div class="p-md rounded-lg bg-surface-container-low flex-col gap-sm">
<p class="font-body-sm text-on-surface italic">{{ item.review.comment || 'Avis sans commentaire.' }}</p>
<span class="font-caption text-caption text-primary font-semibold">Note {{ item.review.rating }} / 5</span>
</div>
} @else {
<div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xs text-secondary font-body-sm text-body-sm">
<div class="flex items-center gap-xs text-on-surface font-medium">
<span class="material-symbols-outlined text-secondary text-base">hourglass_empty</span>
<span>{{ item.status === 'completed' ? 'En attente d’avis client' : 'Prestation en cours de traitement' }}</span>
</div>
</div>
}
`,
  );

  write('frontend/src/app/features/admin/templates/requestDetail.html', src);
  console.log('patched requestDetail');
}

// ---- hide architecture / QA leftovers ----
const hideFiles = [
  'frontend/src/app/features/admin/templates/artisans.html',
  'frontend/src/app/features/admin/templates/artisansPending.html',
];
for (const file of hideFiles) {
  let src = read(file);
  src = src.replace(
    /<section class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">\s*<div class="flex items-center justify-between border-b border-slate-200 pb-3">\s*<div class="flex items-center gap-2">[\s\S]*?Architecture Technique[\s\S]*?<\/section>/,
    (m) => m.replace('<section class="', '<section class="hidden '),
  );
  src = src.replace(
    '<!-- 7. Architecture Technique Angular 18 & Laravel REST API -->',
    '<div class="hidden"><!-- architecture spec --></div>',
  );
  write(file, src);
  console.log('hid architecture', file);
}

{
  let src = read('frontend/src/app/features/admin/templates/dashboard.html');
  src = src.replace('Flux temps réel (WebSockets / Pusher)', 'Flux des dernières demandes');
  src = src.replace(
    '<h3 class="font-label-md text-label-md font-bold text-on-surface mb-xxs">Demandes avec litige ou retard</h3>\n<p class="font-caption text-caption text-secondary mb-md">Devis contestés ou dépassement de délai de prise en charge signalé.</p>',
    '<h3 class="font-label-md text-label-md font-bold text-on-surface mb-xxs">Demandes annulées</h3>\n<p class="font-caption text-caption text-secondary mb-md">Demandes clôturées par le client ou l’artisan.</p>',
  );
  src = src.replace('<span class="">Arbitrer les litiges</span>', '<span class="">Voir les demandes</span>');
  src = src.replace(
    '<h3 class="font-label-md text-label-md font-bold text-on-surface mb-xxs">Abonnements expirant sous 48h</h3>\n<p class="font-caption text-caption text-secondary mb-md">Artisans devant régulariser leur forfait mensuel MTN/Moov Money.</p>',
    '<h3 class="font-label-md text-label-md font-bold text-on-surface mb-xxs">Abonnements en attente</h3>\n<p class="font-caption text-caption text-secondary mb-md">Forfaits en attente de paiement ou d’activation.</p>',
  );
  src = src.replace('{{ stats?.subscriptions_pending || 0 }}', '{{ stats?.subscriptions_pending || 0 }}');
  write('frontend/src/app/features/admin/templates/dashboard.html', src);
  console.log('patched dashboard');
}

{
  let src = read('frontend/src/app/features/admin/templates/subscriptions.html');
  src = src.replace(
    `<button class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
              Plan Pro (98)
            </button>
            <button class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
              Renouvellement auto désactivé (22)
            </button>`,
    '',
  );
  write('frontend/src/app/features/admin/templates/subscriptions.html', src);
  console.log('patched subscriptions');
}

{
  let src = read('frontend/src/app/features/admin/templates/clients.html');
  src = src.replace('id="suspend-client-name">Amina K. Bio</strong>', 'id="suspend-client-name">ce client</strong>');
  write('frontend/src/app/features/admin/templates/clients.html', src);
  console.log('patched clients');
}

console.log('done');
