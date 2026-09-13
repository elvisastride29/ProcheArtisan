import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/app/features/artisan/templates');
function read(file) {
  return fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');
}
function save(file, html) {
  fs.writeFileSync(path.join(dir, file), html);
  console.log('bound', file, html.length);
}
function mustIndex(html, marker, label) {
  const i = html.indexOf(marker);
  if (i === -1) throw new Error(`missing ${label || marker.slice(0, 90)}`);
  return i;
}
function replaceInner(html, startIncl, endExcl, replacement, label) {
  const s = mustIndex(html, startIncl, label + ':start');
  const startEnd = s + startIncl.length;
  const e = html.indexOf(endExcl, startEnd);
  if (e === -1) throw new Error(`missing ${label}:end ${endExcl.slice(0, 80)}`);
  return html.slice(0, startEnd) + '\n' + replacement.trim() + '\n' + html.slice(e);
}
function replaceOnce(html, from, to, label) {
  const i = html.indexOf(from);
  if (i === -1) throw new Error('replaceOnce miss: ' + (label || from.slice(0, 90)));
  return html.slice(0, i) + to + html.slice(i + from.length);
}
function replaceAll(html, from, to, label) {
  if (!html.includes(from)) throw new Error('replaceAll miss: ' + (label || from.slice(0, 80)));
  return html.split(from).join(to);
}

function bindReviews() {
  let html = read('reviews.html');
  html = replaceOnce(html, 'Optimale (4.8★)', 'Optimale ({{ average() }}★)', 'vis');
  html = replaceOnce(html, '>4,8</span>', '>{{ average() }}</span>', 'avg');
  html = replaceOnce(html, 'Basée sur 28 avis clients', 'Basée sur {{ reviews.length }} avis clients', 'based');
  html = replaceOnce(html, 'style="width: 82%;"', '[style.width.%]="pctRating(5)"', 'w5');
  html = replaceOnce(html, 'style="width: 11%;"', '[style.width.%]="pctRating(4)"', 'w4');
  html = replaceOnce(html, 'style="width: 4%;"', '[style.width.%]="pctRating(3)"', 'w3');
  html = replaceOnce(html, 'style="width: 3%;"', '[style.width.%]="pctRating(2)"', 'w2');
  html = replaceOnce(html, 'style="width: 0%;"', '[style.width.%]="pctRating(1)"', 'w1');
  html = html.replace(
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">23</span>',
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">{{ countRating(5) }}</span>',
  );
  html = html.replace(
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">3</span>',
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">{{ countRating(4) }}</span>',
  );
  html = html.replace(
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">1</span>',
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">{{ countRating(3) }}</span>',
  );
  html = html.replace(
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">1</span>',
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">{{ countRating(2) }}</span>',
  );
  html = html.replace(
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">0</span>',
    '<span class="font-label-sm text-label-sm font-bold text-on-surface">{{ countRating(1) }}</span>',
  );
  html = replaceOnce(
    html,
    'placeholder="Rechercher dans mes avis (client, mot-clé, prestation)..." type="text">',
    'placeholder="Rechercher dans mes avis (client, mot-clé, prestation)..." type="text" [(ngModel)]="q" (ngModelChange)="page = 1">',
    'q',
  );
  html = replaceInner(
    html,
    '<div class="inline-flex p-xxs bg-surface-container-low rounded-lg overflow-x-auto max-w-full" id="ratingFilterGroup">',
    '</div>',
    `<button type="button" class="px-sm py-xs rounded-md font-label-sm whitespace-nowrap" [class.bg-surface-container-lowest]="rating === null" [class.font-bold]="rating === null" (click)="setRating(null)">Toutes ({{ reviews.length }})</button>
@for (n of [5,4,3,2,1]; track n) {
<button type="button" class="px-sm py-xs rounded-md font-label-sm whitespace-nowrap" [class.bg-surface-container-lowest]="rating === n" [class.font-bold]="rating === n" (click)="setRating(n)">{{ n }} ★ ({{ countRating(n) }})</button>
}`,
    'chips',
  );
  html = replaceOnce(
    html,
    'id="sortSelector">',
    'id="sortSelector" [(ngModel)]="sort" (ngModelChange)="page = 1">',
    'sort',
  );
  html = replaceOnce(
    html,
    'title="Réinitialiser les filtres" type="button">',
    'title="Réinitialiser les filtres" type="button" (click)="resetFilters()">',
    'reset',
  );
  html = replaceOnce(
    html,
    'Affichage de 4 avis affichés sur 28 récents',
    'Affichage de {{ pageItems.length }} avis sur {{ filtered.length }}',
    'count-label',
  );
  html = replaceInner(
    html,
    '<div class="space-y-md" id="reviewsContainer">',
    '<!-- Empty Search Result Fallback (Hidden by default) -->',
    `@for (rv of pageItems; track rv.id) {
<article class="review-item bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all p-lg flex flex-col md:flex-row gap-lg items-start">
<div class="flex items-center md:flex-col md:items-start gap-md md:w-56 shrink-0">
<div class="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary-fixed text-on-primary-fixed font-bold flex items-center justify-center">{{ initialsOf(rv.author_name) }}</div>
<div>
<h3 class="font-title text-title text-on-surface font-semibold leading-tight">{{ rv.author_name || 'Client' }}</h3>
<div class="mt-xs inline-flex items-center gap-xxs px-xs py-[2px] rounded bg-surface-container-low text-primary font-caption font-semibold">
<span class="material-symbols-outlined text-[13px]">verified</span><span>Client vérifié</span>
</div>
</div>
</div>
<div class="flex-1 min-w-0 flex flex-col space-y-sm">
<div class="flex items-center justify-between gap-sm">
<div class="flex text-[#f59e0b]">@for (s of stars(rv.rating); track s) { <span class="material-symbols-outlined text-[18px]" [style.font-variation-settings]="'FILL ' + (s <= rv.rating ? 1 : 0)">star</span> }</div>
<span class="font-caption text-caption text-outline">{{ rv.created_at | date:'d MMM y' }}</span>
</div>
<p class="font-body-md text-on-surface-variant">{{ rv.comment || 'Sans commentaire.' }}</p>
@if (rv.service_request) {
<a class="text-primary hover:underline font-label-sm font-semibold" [routerLink]="['/artisan/requests', rv.service_request.id]">Voir la demande liée</a>
}
</div>
</article>
} @empty {
<p class="p-xl text-on-surface-variant bg-surface-container-lowest rounded-xl">Aucun avis pour le moment.</p>
}
<div class="flex items-center gap-1 pt-md" >
<button type="button" class="px-2.5 py-1 rounded-md border" [disabled]="page <= 1" (click)="goPage(page - 1)">Précédent</button>
@for (p of pages(); track p) {
<button type="button" class="px-3 py-1 rounded-md" [class.bg-primary]="p === page" [class.text-on-primary]="p === page" (click)="goPage(p)">{{ p }}</button>
}
<button type="button" class="px-2.5 py-1 rounded-md border" [disabled]="page >= lastPage()" (click)="goPage(page + 1)">Suivant</button>
</div>
`,
    'list',
  );
  html = html.replace('id="noResultsBlock"', 'id="noResultsBlock" class="hidden"');
  html = html.replace('id="reportModalBackdrop"', 'class="hidden" id="reportModalBackdrop"');
  save('reviews.html', html);
}

function bindNotifications() {
  let html = read('notifications.html');
  html = replaceOnce(
    html,
    'id="btn-mark-all-read" class="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors shadow-xs">',
    'id="btn-mark-all-read" type="button" (click)="markAll()" class="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors shadow-xs">',
    'markall',
  );
  html = replaceInner(
    html,
    '<div class="flex items-center gap-2" id="status-filters">',
    '</div>',
    `<button type="button" class="status-tab px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all" [class.bg-emerald-700]="tab === 'all'" [class.text-white]="tab === 'all'" [class.text-slate-600]="tab !== 'all'" (click)="setTab('all')">Toutes <span class="ml-1 px-1.5 text-[11px] rounded-full">{{ items.length }}</span></button>
<button type="button" class="status-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all" [class.bg-emerald-700]="tab === 'unread'" [class.text-white]="tab === 'unread'" (click)="setTab('unread')">Non lues <span class="ml-1 px-1.5 text-[11px] rounded-full">{{ unreadCount() }}</span></button>
<button type="button" class="status-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all" [class.bg-emerald-700]="tab === 'read'" [class.text-white]="tab === 'read'" (click)="setTab('read')">Lues <span class="ml-1 px-1.5 text-[11px] rounded-full">{{ readCount() }}</span></button>`,
    'tabs',
  );
  html = replaceOnce(html, 'id="unread-status-indicator">3 notifications non lues</span>', 'id="unread-status-indicator">{{ unreadCount() }} notifications non lues</span>', 'unread-ind');
  html = replaceInner(
    html,
    '<div class="flex flex-wrap items-center gap-2">',
    '</div>\n        </div>',
    `<span class="text-xs font-medium text-slate-400 mr-1">Filtrer par catégorie :</span>
<button type="button" class="type-tag px-2.5 py-1 rounded-md text-xs font-medium" [class.bg-slate-100]="type === 'all'" (click)="setType('all')">Toutes</button>
<button type="button" class="type-tag px-2.5 py-1 rounded-md text-xs font-medium" [class.bg-slate-100]="type === 'request'" (click)="setType('request')">Demandes ({{ typeCount('request') }})</button>
<button type="button" class="type-tag px-2.5 py-1 rounded-md text-xs font-medium" [class.bg-slate-100]="type === 'review'" (click)="setType('review')">Avis ({{ typeCount('review') }})</button>
<button type="button" class="type-tag px-2.5 py-1 rounded-md text-xs font-medium" [class.bg-slate-100]="type === 'subscription'" (click)="setType('subscription')">Abonnement ({{ typeCount('subscription') }})</button>
<button type="button" class="type-tag px-2.5 py-1 rounded-md text-xs font-medium" [class.bg-slate-100]="type === 'account'" (click)="setType('account')">Profil & Sécurité ({{ typeCount('account') }})</button>`,
    'types',
  );
  html = replaceInner(
    html,
    '<div id="notifications-container" class="space-y-3">',
    '</div>',
    `@for (n of pageItems; track n.id) {
<div class="bg-white rounded-xl border shadow-xs p-4 relative flex flex-col sm:flex-row sm:items-center justify-between gap-4" [class.border-emerald-200/90]="!n.read_at" [class.border-slate-200]="!!n.read_at">
<div class="flex items-start gap-4">
<div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
<i class="fa-solid fa-bell text-base"></i>
</div>
<div class="space-y-1">
<div class="flex flex-wrap items-center gap-2">
<h3 class="text-sm font-bold text-slate-900">{{ n.title }}</h3>
@if (!n.read_at) { <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-700 text-white">Non lue</span> }
<span class="text-xs text-slate-400 font-medium">{{ n.created_at | date:'d MMM y, HH:mm' }}</span>
</div>
<p class="text-sm text-slate-700 leading-snug">{{ n.body }}</p>
</div>
</div>
<div class="flex items-center gap-2 shrink-0">
@if (!n.read_at) {
<button type="button" class="p-2 text-slate-400 hover:text-emerald-700 hover:bg-slate-100 rounded-lg text-xs font-semibold" (click)="mark(n)">Marquer lu</button>
}
@if (requestId(n); as rid) {
<a class="px-3 py-2 text-xs font-bold text-white bg-emerald-700 rounded-lg" [routerLink]="['/artisan/requests', rid]">Voir la demande</a>
}
</div>
</div>
} @empty {
<p class="p-8 text-sm text-slate-500 bg-white rounded-xl border">Aucune notification.</p>
}
<div class="flex items-center gap-1 pt-2">
<button type="button" class="px-2.5 py-1 rounded-md border" [disabled]="page <= 1" (click)="goPage(page - 1)">Précédent</button>
@for (p of pages(); track p) {
<button type="button" class="px-3 py-1 rounded-md" [class.bg-emerald-700]="p === page" [class.text-white]="p === page" (click)="goPage(p)">{{ p }}</button>
}
<button type="button" class="px-2.5 py-1 rounded-md border" [disabled]="page >= lastPage()" (click)="goPage(page + 1)">Suivant</button>
</div>`,
    'list',
  );
  save('notifications.html', html);
}

function bindProfile() {
  let html = read('profile.html');
  html = replaceOnce(html, '>Vérifié\n                </span>', '>{{ verificationLabel() }}\n                </span>', 'verif');
  html = replaceOnce(html, '75 % complété', '{{ completenessPct() }} % complété', 'pct');
  html = replaceOnce(html, 'style="width: 75%"', '[style.width.%]="completenessPct()"', 'bar');
  html = replaceOnce(html, '3 critères restants', '{{ remainingCount() }} critères restants', 'remain');
  html = replaceOnce(
    html,
    'id="toastSuccess" class="bg-brand-50 border border-brand-200 text-brand-800 rounded-xl px-4 py-3 text-sm flex items-center justify-between shadow-xs">',
    'id="toastSuccess" class="bg-brand-50 border border-brand-200 text-brand-800 rounded-xl px-4 py-3 text-sm flex items-center justify-between shadow-xs" [class.hidden]="!saved">',
    'toast',
  );
  html = replaceOnce(
    html,
    `<img id="avatarPreview" src="https://lh3.googleusercontent.com/aida/AEtjO1VBj28j9SdeFPWTGUJu1gzUXW4V251DhhwS-sXvNOOwHiuOsjPRor32RaH37-rwEkogZfpVIebGagtQV1BjF1A7f9qvuvHdq7i7eN-DNYw6XybG3TNTCOLHgw4jg6xUmXXwn_jSI3XF7ME1BVZJ8KbXFks96S4WTe1tvYkC53Y6iLqZhEc9k8Sg86J_4ZxOkNIMky9LCNSe9tf4613ZlNnV64OD3NP_bNTM8PAhoGp6TFZUzsOJPyxESLQ" alt="Jean K. Dossou" class="w-28 h-28 rounded-2xl object-cover ring-4 ring-slate-100 shadow-md">`,
    `@if (photoPreview) {
                  <img id="avatarPreview" [src]="photoPreview" [alt]="display_name" class="w-28 h-28 rounded-2xl object-cover ring-4 ring-slate-100 shadow-md">
                  } @else {
                  <div class="w-28 h-28 rounded-2xl bg-brand-50 text-brand-700 font-bold text-2xl flex items-center justify-center ring-4 ring-slate-100">{{ initialsOf() }}</div>
                  }`,
    'photo',
  );
  html = replaceOnce(
    html,
    '<input type="file" class="hidden" accept="image/png, image/jpeg">',
    '<input type="file" class="hidden" accept="image/png, image/jpeg" (change)="onPhoto($event)">',
    'file',
  );
  html = replaceOnce(
    html,
    '<form class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">',
    '<form class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6" (ngSubmit)="save()">',
    'form',
  );
  html = replaceOnce(
    html,
    '<input type="text" value="Jean K. Dossou" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">',
    '<input type="text" name="display_name" [(ngModel)]="display_name" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">',
    'name',
  );
  html = replaceOnce(
    html,
    '<input type="tel" value="97 00 00 00" class="w-full pl-14 pr-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">',
    '<input type="tel" name="contact_phone" [(ngModel)]="contact_phone" class="w-full pl-14 pr-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">',
    'phone',
  );
  html = replaceOnce(
    html,
    `<select class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">
                    <option value="plombier" selected>Plombier</option>
                    <option value="electricien">Électricien</option>
                    <option value="frigoriste">Frigoriste (Climatisation)</option>
                    <option value="menuisier">Menuisier</option>
                    <option value="peintre">Peintre en bâtiment</option>
                    <option value="macon">Maçon</option>
                    <option value="carreleur">Carreleur</option>
                    <option value="soudeur">Soudeur & Ferronnier</option>
                    <option value="mecanicien">Mécanicien</option>
                    <option value="jardinier">Jardinier & Paysagiste</option>
                    <option value="autre">Autre métier artisanal</option>
                  </select>`,
    `<select name="category_id" [(ngModel)]="category_id" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">
                    <option [ngValue]="null">Choisir une catégorie</option>
                    @for (c of categories; track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
                  </select>`,
    'cat',
  );
  html = replaceOnce(
    html,
    '<input type="text" value="Plomberie & Sanitaire" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">',
    '<input type="text" [value]="profile?.category?.name || \'\'" readonly class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900">',
    'cat-ro',
  );
  html = replaceOnce(
    html,
    `<select class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">
                    <option value="1">Moins d'un an</option>
                    <option value="3">3 ans</option>
                    <option value="5">5 ans</option>
                    <option value="8">8 ans</option>
                    <option value="12" selected>12 ans d'expérience</option>
                    <option value="15">Plus de 15 ans</option>
                  </select>`,
    `<input type="number" name="years" min="0" [(ngModel)]="years_of_experience" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900">`,
    'years',
  );
  html = replaceOnce(
    html,
    '<input type="text" value="Cotonou & Abomey-Calavi" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">',
    '<input type="text" [value]="cityLabel()" readonly class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900">',
    'city',
  );
  html = replaceInner(
    html,
    '<div class="flex flex-wrap gap-2 pt-1">',
    '</div>\n              </div>',
    `<input type="text" name="specialties" [(ngModel)]="specialties" placeholder="Ex : fuite, chauffe-eau, sanitaires" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm">
<p class="text-[11px] text-slate-400">Séparez les spécialités par des virgules.</p>`,
    'specs',
  );
  html = replaceOnce(
    html,
    `<textarea rows="4" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all leading-relaxed">Artisan plombier certifié avec plus de 12 ans d'expérience au Bénin. Spécialisé dans le dépannage d'urgence, l'installation sanitaire complète, la pose de chauffe-eau et la détection de fuites non destructives. J'interviens rapidement auprès des particuliers et des entreprises avec un travail soigné et garanti.</textarea>`,
    `<textarea rows="4" name="description" [(ngModel)]="description" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all leading-relaxed"></textarea>`,
    'desc',
  );
  html = replaceOnce(
    html,
    '<button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-xl shadow-sm shadow-brand-500/25 transition-all">',
    '<button type="submit" [disabled]="loading" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-xl shadow-sm shadow-brand-500/25 transition-all">',
    'submit',
  );
  html = html.replace(
    '<a href="#" class="inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 font-semibold bg-brand-50 hover:bg-brand-100 px-2.5 py-1 rounded-md transition-colors">',
    '<a routerLink="/artisan/achievements" class="inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 font-semibold bg-brand-50 hover:bg-brand-100 px-2.5 py-1 rounded-md transition-colors">',
  );
  html = html.replaceAll('href="#"', 'routerLink="/artisan/services"');
  html = html.replace('3 services actifs configurés pour les demandes directes.', '{{ profile?.services?.length || 0 }} services configurés.');
  save('profile.html', html);
}

bindReviews();
bindNotifications();
bindProfile();
console.log('rest A bound');
