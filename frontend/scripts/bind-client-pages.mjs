import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/app/features/client/templates');

function read(file) {
  return fs.readFileSync(path.join(dir, file), 'utf8');
}
function write(file, html) {
  fs.writeFileSync(path.join(dir, file), html);
  console.log('bound', file, html.length);
}
function mustIndex(html, marker, label) {
  const i = html.indexOf(marker);
  if (i === -1) throw new Error(`missing ${label || marker.slice(0, 80)}`);
  return i;
}
function replaceInner(html, startIncl, endExcl, replacement, label) {
  const s = mustIndex(html, startIncl, label + ':start');
  const startEnd = s + startIncl.length;
  const e = html.indexOf(endExcl, startEnd);
  if (e === -1) throw new Error(`missing ${label}:end ${endExcl.slice(0, 80)}`);
  return html.slice(0, startEnd) + '\n' + replacement.trim() + '\n' + html.slice(e);
}
function replaceAll(html, from, to) {
  if (!html.includes(from)) throw new Error('replaceAll miss: ' + from.slice(0, 80));
  return html.split(from).join(to);
}
function replaceOnce(html, from, to, label) {
  const i = html.indexOf(from);
  if (i === -1) throw new Error('replaceOnce miss: ' + (label || from.slice(0, 80)));
  return html.slice(0, i) + to + html.slice(i + from.length);
}

const artisanCard = `@for (a of artisans; track a.id) {
<article class="bg-white rounded-2xl border border-surface-border p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between group">
<div>
<div class="flex items-start gap-3.5">
<div class="relative shrink-0">
@if (a.photo_url) {
<img [alt]="a.display_name" class="w-14 h-14 rounded-xl object-cover ring-2 ring-slate-100" [src]="a.photo_url"/>
} @else {
<div class="w-14 h-14 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold ring-2 ring-slate-100">{{ a.display_name.charAt(0) }}</div>
}
</div>
<div class="flex-1 min-w-0">
<div class="flex items-center gap-1.5">
<h3 class="font-bold text-slate-900 text-base leading-snug truncate group-hover:text-brand-600 transition-colors">{{ a.display_name }}</h3>
@if (a.is_verified) {
<span class="inline-flex items-center text-brand-600" title="Artisan certifié et identité vérifiée">
<svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path clip-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fill-rule="evenodd"></path></svg>
</span>
}
</div>
<p class="text-xs font-semibold text-slate-600 mt-0.5">{{ a.category?.name }}</p>
<div class="flex items-center gap-2 mt-1 text-xs">
<div class="flex items-center text-amber-500 font-bold">
<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
<span class="ml-1 text-slate-800 font-bold">{{ a.rating_average }}</span>
</div>
<span class="text-slate-300">•</span>
<span class="text-slate-500">{{ a.reviews_count }} avis</span>
</div>
</div>
</div>
<div class="flex items-center gap-1.5 text-xs text-slate-500 mt-3">
<svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
<span>{{ a.primary_location?.city }} {{ a.primary_location?.district }}</span>
</div>
<p class="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">{{ a.description || 'Artisan vérifié disponible pour intervention.' }}</p>
</div>
<div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
<a class="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold" [routerLink]="['/client/artisans', a.id]">Voir le profil</a>
<a class="px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold" [routerLink]="['/client/requests/new']" [queryParams]="{ artisan: a.id }">Demander une prestation</a>
</div>
</article>
} @empty {
@if (loaded) {
<p class="col-span-full text-sm text-slate-500 p-6 bg-white rounded-xl border">Aucun artisan ne correspond à cette recherche.</p>
}
}`;

const searchListCard = `@for (a of artisans; track a.id) {
<div class="bg-white rounded-xl border border-slate-200/90 hover:border-brand/40 p-5 shadow-2xs hover:shadow-md transition duration-200 relative group">
<div class="flex flex-col sm:flex-row items-start gap-4">
<div class="relative flex-shrink-0">
<div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center font-bold text-lg text-slate-600">
@if (a.photo_url) {
<img [alt]="a.display_name" class="w-full h-full object-cover" [src]="a.photo_url">
} @else {
<span>{{ a.display_name.charAt(0) }}</span>
}
</div>
</div>
<div class="flex-1 min-w-0 space-y-2">
<div class="flex items-start justify-between gap-2">
<div>
<div class="flex items-center gap-2 flex-wrap">
<h3 class="font-bold text-base text-slate-900 group-hover:text-brand transition">{{ a.display_name }}</h3>
@if (a.is_verified) {
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200">Vérifié</span>
}
<span class="text-xs font-semibold text-slate-600">{{ a.category?.name }}</span>
</div>
<div class="flex items-center gap-3 text-xs mt-1 text-slate-500 flex-wrap">
<div class="flex items-center gap-1 font-bold text-slate-800">
<span class="text-amber-400 text-sm">★</span>
<span>{{ a.rating_average }}</span>
<span class="text-slate-400 font-normal">({{ a.reviews_count }} avis)</span>
</div>
<div class="flex items-center gap-1 text-slate-600">
<span class="font-medium">{{ a.primary_location?.city }} {{ a.primary_location?.district }}</span>
</div>
</div>
</div>
</div>
<p class="text-xs text-slate-600 leading-relaxed">{{ a.description || 'Artisan vérifié disponible pour intervention.' }}</p>
</div>
</div>
<div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
<a class="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold" [routerLink]="['/client/artisans', a.id]">Voir le profil</a>
<a class="px-4 py-2 rounded-lg bg-brand hover:bg-brand-600 text-white text-xs font-semibold" [routerLink]="['/client/requests/new']" [queryParams]="{ artisan: a.id }">Demander une prestation</a>
</div>
</div>
} @empty {
@if (loaded) {
<p class="text-sm text-slate-500 p-6 bg-white rounded-xl border">Aucun artisan ne correspond à cette recherche.</p>
}
}`;

/* ---------------- dashboard ---------------- */
{
  let html = read('dashboard.html');
  html = replaceOnce(html, 'Bonjour, Marc', 'Bonjour, {{ firstName() }}', 'hello');
  html = replaceOnce(html, 'Jeudi 12 mars 2026', '{{ todayLabel() }}', 'date');
  html = replaceOnce(
    html,
    '<form class="flex flex-col lg:flex-row gap-sm bg-surface-container-low p-xs rounded-xl">',
    '<form class="flex flex-col lg:flex-row gap-sm bg-surface-container-low p-xs rounded-xl" (ngSubmit)="goSearch()">',
    'form',
  );
  html = replaceOnce(
    html,
    'id="service-search" placeholder="Ex. Plombier, électricien, climaticien..." type="text">',
    'id="service-search" name="q" [(ngModel)]="q" placeholder="Ex. Plombier, électricien, climaticien..." type="text">',
    'q',
  );
  html = replaceOnce(
    html,
    'id="zone-search" placeholder="Ex. Cotonou, Abomey-Calavi, Akpakpa..." type="text">',
    'id="zone-search" name="city" [(ngModel)]="city" placeholder="Ex. Cotonou, Abomey-Calavi, Akpakpa..." type="text">',
    'city',
  );
  html = replaceOnce(
    html,
    'cursor-pointer" type="button">\n<span class="material-symbols-outlined text-[20px]">search</span>',
    'cursor-pointer" type="submit">\n<span class="material-symbols-outlined text-[20px]">search</span>',
    'submit',
  );
  for (const label of ['Plombier', 'Électricien', 'Climaticien', 'Menuisier', 'Peintre', 'Carreleur', 'Maçon']) {
    html = replaceAll(html, `type="button">${label}</button>`, `type="button" (click)="suggest('${label}')">${label}</button>`);
  }
  html = replaceOnce(html, '<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">1</span>', '<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">{{ count(\'pending\') }}</span>', 'kpi1');
  html = replaceOnce(html, '<span class="font-headline-lg text-headline-lg text-primary font-extrabold">2</span>', '<span class="font-headline-lg text-headline-lg text-primary font-extrabold">{{ count(\'accepted\') }}</span>', 'kpi2');
  html = replaceOnce(html, '<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">6</span>', '<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">{{ count(\'completed\') }}</span>', 'kpi3');
  html = replaceOnce(html, '<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">5</span>', '<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">{{ reviewsCount }}</span>', 'kpi4');
  html = replaceInner(
    html,
    '<div class="flex flex-col gap-sm" id="requests-container">',
    '</section>\n<section class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md p-lg rounded-2xl bg-surface-container shadow-sm">',
    `@for (r of recentRequests(); track r.id) {
<article class="flex flex-col sm:flex-row sm:items-center justify-between p-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors gap-md">
<div class="flex items-start gap-md">
<div class="w-12 h-12 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm shrink-0">
<span class="material-symbols-outlined text-[26px]">{{ serviceIcon(r.service?.name) }}</span>
</div>
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-xs flex-wrap">
<span class="font-label-md text-label-md text-on-surface font-bold">{{ r.artisan_profile?.display_name }}</span>
<span class="font-caption text-caption text-outline">•</span>
<span class="font-caption text-caption text-on-surface-variant font-medium">{{ r.service?.name }}</span>
</div>
<h4 class="font-body-md text-body-md text-on-surface font-semibold mt-xxs">{{ r.title }}</h4>
<span class="font-caption text-caption text-outline mt-xxs">{{ r.created_at | date:'d MMM y' }} • {{ r.city }}</span>
</div>
</div>
<div class="flex items-center justify-between sm:justify-end gap-md shrink-0">
<span class="inline-flex items-center px-sm py-xxs rounded-full bg-surface-container-high text-on-surface font-caption text-caption font-bold">{{ statusLabel(r.status) }}</span>
<a class="px-md py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-semibold transition-colors shadow-sm" [routerLink]="['/client/requests', r.id]">Détails</a>
</div>
</article>
} @empty {
<p class="font-body-md text-on-surface-variant p-md">Aucune demande pour le moment.</p>
}
</div>
`,
    'requests',
  );
  html = replaceInner(
    html,
    '<div class="flex flex-col gap-sm">\n',
    '<a class="w-full flex items-center justify-center gap-xs py-sm rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md font-semibold transition-colors mt-xs"   routerLink="/client/search">',
    `@for (a of artisans; track a.id) {
<div class="flex flex-col p-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-all gap-sm">
<div class="flex items-start gap-sm">
@if (a.photo_url) {
<img class="w-14 h-14 rounded-lg object-cover shadow-sm shrink-0" [alt]="a.display_name" [src]="a.photo_url">
} @else {
<div class="w-14 h-14 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">{{ a.display_name.charAt(0) }}</div>
}
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-xxs">
<h4 class="font-label-md text-label-md text-on-surface font-bold truncate">{{ a.display_name }}</h4>
@if (a.is_verified) {
<span class="material-symbols-outlined text-primary text-[16px]" style="font-variation-settings: 'FILL' 1;" title="Vérifié">verified</span>
}
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant">{{ a.category?.name }}</span>
<div class="flex items-center gap-xs mt-xxs">
<span class="material-symbols-outlined text-outline text-[14px]">pin_drop</span>
<span class="font-caption text-caption text-outline">{{ a.primary_location?.city }} {{ a.primary_location?.district }}</span>
</div>
</div>
</div>
<div class="flex items-center justify-between pt-xxs">
<div class="inline-flex items-center gap-xxs px-xs py-xxs rounded-md bg-surface-container-lowest text-on-surface font-caption text-caption font-bold shadow-xs">
<span class="material-symbols-outlined text-on-surface text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span>{{ a.rating_average }}</span>
<span class="text-outline font-normal">({{ a.reviews_count }} avis)</span>
</div>
<a class="px-sm py-xxs rounded-lg bg-surface-container-lowest hover:bg-primary hover:text-on-primary text-primary font-label-sm text-label-sm font-semibold transition-colors shadow-sm" [routerLink]="['/client/artisans', a.id]">Voir le profil</a>
</div>
</div>
}
</div>
`,
    'artisans',
  );
  html = html.replace(
    'href="#"',
    'routerLink="/comment-ca-marche"',
  );
  html = html.replace(
    '<footer class="mt-lg p-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-md">',
    '<footer class="hidden mt-lg p-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-md">',
  );
  write('dashboard.html', html);
}

/* ---------------- search (recherche) ---------------- */
{
  let html = read('search.html');
  html = replaceOnce(
    html,
    'Voici les artisans correspondant à votre recherche pour <span class="font-bold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200 inline-block shadow-xs">Plombier à Abomey-Calavi</span>',
    'Voici les artisans correspondant à votre recherche @if (q || city) { <span class="font-bold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200 inline-block shadow-xs">{{ q || \'Artisan\' }} @if (city) { à {{ city }} }</span> }',
    'summary',
  );
  html = replaceOnce(html, '<form class="flex flex-col md:flex-row items-center gap-3">', '<form class="flex flex-col md:flex-row items-center gap-3" (ngSubmit)="search()">', 'form');
  html = replaceOnce(
    html,
    'placeholder="Ex. Plombier, électricien..." type="text" value="Plombier">',
    'name="q" [(ngModel)]="q" placeholder="Ex. Plombier, électricien..." type="text">',
    'q',
  );
  html = replaceOnce(
    html,
    'placeholder="Ex. Cotonou, Calavi..." type="text" value="Abomey-Calavi">',
    'name="city" [(ngModel)]="city" placeholder="Ex. Cotonou, Calavi..." type="text">',
    'city',
  );
  html = replaceOnce(html, 'id="results-counter">24 artisans trouvés</span>', 'id="results-counter">{{ total }} artisan{{ total > 1 ? \'s\' : \'\' }} trouvé{{ total > 1 ? \'s\' : \'\' }}</span>', 'counter');
  html = html.replace('3 actifs', '{{ activeFilters() }} actifs');
  html = html.replace('href="/client/search"', 'routerLink="/client/search"');
  html = replaceInner(html, '<div class="space-y-4" id="state-nominal">', '<div class="space-y-4 hidden" id="state-few">', searchListCard + '\n', 'nominal');
  write('search.html', html);
}

/* ---------------- results (trouver un artisan) ---------------- */
{
  let html = read('results.html');
  html = html.replace(
    '<div class="inline-flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm text-xs self-start md:self-auto">',
    '<div class="hidden inline-flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm text-xs self-start md:self-auto">',
  );
  html = replaceOnce(html, '<form class="flex flex-col lg:flex-row items-stretch lg:items-center gap-3" id="searchForm">', '<form class="flex flex-col lg:flex-row items-stretch lg:items-center gap-3" id="searchForm" (ngSubmit)="search()">', 'form');
  html = replaceOnce(
    html,
    'id="inputQuery" placeholder="Ex. Plombier, électricien, réparation de climatiseur..." type="text" value="Climaticien"/>',
    'id="inputQuery" name="q" [(ngModel)]="q" placeholder="Ex. Plombier, électricien, réparation de climatiseur..." type="text"/>',
    'q',
  );
  html = replaceOnce(
    html,
    'id="inputLocation" placeholder="Ex. Cotonou, Abomey-Calavi..." type="text" value="Cotonou"/>',
    'id="inputLocation" name="city" [(ngModel)]="city" placeholder="Ex. Cotonou, Abomey-Calavi..." type="text"/>',
    'city',
  );
  html = replaceInner(
    html,
    '<select class="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold rounded-lg pl-3 pr-8 py-2 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-colors cursor-pointer" id="filterTrade">',
    '</select>',
    `<option value="">Tous les métiers</option>
@for (c of categories; track c.id) {
<option [value]="c.id">{{ c.name }}</option>
}`,
    'trade',
  );
  html = html.replace('id="filterTrade"', 'id="filterTrade" name="category_id" [(ngModel)]="categoryId" (ngModelChange)="search()"');
  html = html.replace('id="filterRating"', 'id="filterRating" name="min_rating" [(ngModel)]="minRating" (ngModelChange)="search()"');
  html = html.replace(
    '<span class="bg-brand-50 text-brand-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-brand-100">24 professionnels</span>',
    '<span class="bg-brand-50 text-brand-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-brand-100">{{ total }} professionnel{{ total > 1 ? \'s\' : \'\' }}</span>',
  );
  html = html.replace('<div class="space-y-6" id="viewNominal">', '<div class="space-y-6" id="viewNominal" [class.hidden]="loaded && artisans.length === 0">');
  html = html.replace('<div class="hidden py-12" id="viewEmpty">', '<div class="py-12" id="viewEmpty" [class.hidden]="!loaded || artisans.length > 0">');
  html = replaceInner(
    html,
    '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">',
    '<!-- PAGINATION (Simple & Responsive) -->',
    artisanCard + '\n</div>\n',
    'grid',
  );
  html = html.replace(
    'Affichage de <span class="font-bold text-slate-800">1</span> à <span class="font-bold text-slate-800">6</span> sur <span class="font-bold text-slate-800">24</span> artisans qualifiés',
    'Affichage de {{ total }} artisan{{ total > 1 ? \'s\' : \'\' }} qualifié{{ total > 1 ? \'s\' : \'\' }}',
  );
  write('results.html', html);
}

/* ---------------- requests ---------------- */
{
  let html = read('requests.html');
  html = html.replace(
    '<div class="hidden lg:flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">',
    '<div class="hidden items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">',
  );
  html = html.replace('href="#/client/search"', 'routerLink="/client/search"');
  html = html.replace('id="stat-pending">1</span>', 'id="stat-pending">{{ count(\'pending\') }}</span>');
  html = html.replace('id="stat-accepted">2</span>', 'id="stat-accepted">{{ count(\'accepted\') }}</span>');
  html = html.replace('id="stat-completed">6</span>', 'id="stat-completed">{{ count(\'completed\') }}</span>');
  html = html.replace('id="stat-cancelled">1</span>', 'id="stat-cancelled">{{ count(\'cancelled\') }}</span>');
  html = html.replace(
    '<div class="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-amber-300 transition-all cursor-pointer group">',
    '<div class="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-amber-300 transition-all cursor-pointer group" (click)="setFilter(\'pending\')">',
  );
  html = html.replace(
    '<div class="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer group">',
    '<div class="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer group" (click)="setFilter(\'accepted\')">',
  );
  html = html.replace(
    '<div class="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-indigo-300 transition-all cursor-pointer group">',
    '<div class="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-indigo-300 transition-all cursor-pointer group" (click)="setFilter(\'completed\')">',
  );
  html = html.replace(
    '<div class="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-slate-400 transition-all cursor-pointer group">',
    '<div class="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-slate-400 transition-all cursor-pointer group" (click)="setFilter(\'cancelled\')">',
  );
  html = html.replace(
    'id="search-input" placeholder="Rechercher une demande (artisan, service, référence...)" type="text"/>',
    'id="search-input" name="q" [(ngModel)]="q" placeholder="Rechercher une demande (artisan, service, référence...)" type="text"/>',
  );
  html = html.replace('id="status-filter"', 'id="status-filter" [(ngModel)]="filter" name="status"');
  html = replaceInner(
    html,
    '<tbody class="divide-y divide-slate-100 text-sm" id="demandes-tbody">',
    '</tbody>',
    `@for (r of requests; track r.id) {
<tr class="hover:bg-slate-50/80 transition-colors group">
<td class="py-4 px-6">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">{{ (r.artisan_profile?.display_name || '?').charAt(0) }}</div>
<div>
<div class="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{{ r.artisan_profile?.display_name || 'Artisan' }}</div>
<div class="text-xs text-slate-500">{{ r.service?.name }} • {{ r.city }}</div>
</div>
</div>
</td>
<td class="py-4 px-6">
<div class="font-semibold text-slate-800">{{ r.title }}</div>
<div class="text-xs text-slate-500 truncate max-w-xs">{{ r.description }}</div>
</td>
<td class="py-4 px-6 whitespace-nowrap">
<div class="text-slate-800 font-medium">{{ r.created_at | date:'d MMMM y' }}</div>
<div class="text-xs text-slate-400">Réf. #DEM-{{ r.id }}</div>
</td>
<td class="py-4 px-6 whitespace-nowrap">
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border" [class]="statusBadgeClass(r.status)">{{ statusLabel(r.status) }}</span>
@if (r.unread_messages_count) {
<span class="ml-2 px-2 py-0.5 rounded-full bg-brand-500 text-white text-[10px] font-bold">{{ r.unread_messages_count }}</span>
}
</td>
<td class="py-4 px-6 text-right whitespace-nowrap">
<a class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors" [routerLink]="['/client/requests', r.id]">Voir la demande</a>
</td>
</tr>
} @empty {
<tr><td class="py-8 px-6 text-slate-500" colspan="5">Aucune demande.</td></tr>
}`,
    'tbody',
  );
  write('requests.html', html);
}

/* ---------------- notifications ---------------- */
{
  let html = read('notifications.html');
  html = replaceOnce(
    html,
    '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200" id="unread-counter-badge">\n                3 non lues\n              </span>',
    '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200" id="unread-counter-badge">{{ unreadCount() }} non lue{{ unreadCount() > 1 ? \'s\' : \'\' }}</span>',
    'badge',
  );
  html = replaceOnce(
    html,
    '<button class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100/80 border border-brand-200/80 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/20">',
    '<button type="button" (click)="markAll()" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100/80 border border-brand-200/80 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/20">',
    'markall',
  );
  html = html.replace('id="tab-filter-all"', 'id="tab-filter-all" type="button" (click)="tab = \'all\'" [class.bg-white]="tab === \'all\'" [class.font-bold]="tab === \'all\'"');
  html = html.replace('id="tab-filter-unread"', 'id="tab-filter-unread" type="button" (click)="tab = \'unread\'"');
  html = html.replace('id="tab-filter-read"', 'id="tab-filter-read" type="button" (click)="tab = \'read\'"');
  html = html.replace('id="count-all-tab">(5)</span>', 'id="count-all-tab">({{ items.length }})</span>');
  html = html.replace('id="count-unread-tab">3</span>', 'id="count-unread-tab">{{ unreadCount() }}</span>');
  html = html.replace('id="count-read-tab">(2)</span>', 'id="count-read-tab">({{ readCount() }})</span>');
  html = replaceInner(
    html,
    '<div class="space-y-3" id="state-nominal-container">',
    '<div class="hidden bg-white rounded-2xl border border-slate-200/80 p-10 sm:p-14 text-center shadow-sm" id="state-filter-empty">',
    `@for (n of filtered(); track n.id) {
<article class="rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm hover:shadow transition-all group relative" [class]="n.read_at ? 'notification-read-bg' : 'notification-unread-bg'">
<div class="flex items-start gap-3.5 sm:gap-4">
<div class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
</div>
<div class="flex-1 min-w-0">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
<div class="flex items-center gap-2">
@if (!n.read_at) { <span class="w-2 h-2 rounded-full bg-brand-600 flex-shrink-0"></span> }
<h2 class="text-sm sm:text-base font-bold text-slate-900">{{ n.title }}</h2>
</div>
<time class="text-xs text-slate-500 font-medium">{{ n.created_at | date:'d MMM y HH:mm' }}</time>
</div>
<p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">{{ n.body }}</p>
<div class="flex flex-wrap items-center gap-2">
@if (requestId(n); as rid) {
<a class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold" [routerLink]="['/client/requests', rid]">Voir la demande</a>
}
@if (!n.read_at) {
<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100" (click)="mark(n)">Marquer comme lue</button>
}
</div>
</div>
</div>
</article>
} @empty {
<p class="text-sm text-slate-500 p-6 bg-white rounded-2xl border">Aucune notification.</p>
}
`,
    'notifs',
  );
  write('notifications.html', html);
}

/* ---------------- reviews ---------------- */
{
  let html = read('reviews.html');
  html = html.replace('href="#"', 'routerLink="/client/search"');
  html = html.replace('<span class="text-3xl font-bold text-slate-900">4</span>', '<span class="text-3xl font-bold text-slate-900">{{ reviews.length }}</span>');
  html = html.replace('id="pending-kpi-count">1</span>', 'id="pending-kpi-count">{{ pendingCount }}</span>');
  html = html.replace('id="search-input" placeholder="Artisan, métier, mot-clé..." type="text"/>', 'id="search-input" name="q" [(ngModel)]="q" placeholder="Artisan, métier, mot-clé..." type="text"/>');
  html = html.replace('<section class="bg-[#e8f5ee]/70 border border-emerald-200/80 rounded-2xl p-5 lg:p-6 space-y-4" id="pending-box">', '<section class="bg-[#e8f5ee]/70 border border-emerald-200/80 rounded-2xl p-5 lg:p-6 space-y-4" id="pending-box" [class.hidden]="!pendingCount">');
  html = replaceInner(
    html,
    '<div class="space-y-4" id="reviews-list">',
    '<div class="hidden bg-white p-8 rounded-xl border border-slate-200 text-center space-y-2" id="empty-search-state">',
    `@for (rv of filtered(); track rv.id) {
<article class="bg-white p-5 lg:p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
<div>
<h3 class="font-bold text-slate-900 text-base">{{ rv.service_request?.artisan_profile?.display_name || 'Artisan' }}</h3>
<p class="text-xs font-semibold text-slate-700 mt-1">{{ rv.service_request?.title }}</p>
<span class="text-[11px] text-slate-400">{{ rv.created_at | date:'d MMM y' }}</span>
</div>
<div class="flex sm:flex-col items-center sm:items-end gap-1.5">
<span class="text-amber-500 font-bold">{{ rv.rating }} / 5</span>
</div>
</div>
@if (rv.comment) {
<div class="bg-slate-50/80 rounded-lg p-3.5 border border-slate-100">
<p class="text-sm text-slate-700 leading-relaxed">{{ rv.comment }}</p>
</div>
}
</article>
} @empty {
<p class="text-sm text-slate-500">Vous n’avez pas encore publié d’avis.</p>
}
`,
    'reviews',
  );
  write('reviews.html', html);
}

console.log('core pages bound');
