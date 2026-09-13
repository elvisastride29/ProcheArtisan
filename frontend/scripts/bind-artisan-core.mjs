import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/app/features/artisan/templates');

function read(file) {
  return fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');
}
function write(file, html) {
  fs.writeFileSync(path.join(dir, html === undefined ? file : path.join(dir, file) === file ? file : path.join(dir, file)), html);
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
function hideBlock(html, startMarker, endMarker, label) {
  const s = mustIndex(html, startMarker, label);
  const e = html.indexOf(endMarker, s);
  if (e === -1) throw new Error('hideBlock end miss ' + label);
  return html.slice(0, s) + `<div class="hidden">${html.slice(s, e)}</div>\n` + html.slice(e);
}

function stripPt16(html) {
  return html
    .replace('relative pt-16 bg-background min-h-screen', 'flex-1 bg-background')
    .replace('relative pt-16 ', '');
}

function bindDashboard() {
  let html = read('dashboard.html');
  html = replaceOnce(html, 'Bonjour, Jean', 'Bonjour, {{ firstName() || "artisan" }}', 'greet');
  html = replaceOnce(html, 'Jeudi 12 mars 2026 • Cotonou, Bénin', '{{ today() }}', 'today');
  html = replaceOnce(
    html,
    '<section class="bg-gradient-to-r from-emerald-50 via-white to-white border border-emerald-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">',
    '@if (!profileComplete()) {\n        <section class="bg-gradient-to-r from-emerald-50 via-white to-white border border-emerald-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">',
    'complete-open',
  );
  html = replaceOnce(html, 'Profil complété à 60 %', 'Profil complété à {{ completenessPct() }} %', 'pct-label');
  html = replaceOnce(html, 'style="width: 60%"', '[style.width.%]="completenessPct()"', 'pct-bar');
  html = replaceOnce(
    html,
    `            </a>
          </div>
        </section>

        <!-- 3. STATISTIQUES PRINCIPALES`,
    `            </a>
          </div>
        </section>
        }

        <!-- 3. STATISTIQUES PRINCIPALES`,
    'complete-close',
  );
  html = replaceOnce(
    html,
    '<span class="text-3xl font-extrabold text-slate-900 tracking-tight">3</span>',
    '<span class="text-3xl font-extrabold text-slate-900 tracking-tight">{{ count("pending") }}</span>',
    'kpi-pending',
  );
  html = replaceOnce(
    html,
    '<span class="text-3xl font-extrabold text-slate-900 tracking-tight">2</span>',
    '<span class="text-3xl font-extrabold text-slate-900 tracking-tight">{{ count("accepted") }}</span>',
    'kpi-accepted',
  );
  html = replaceOnce(
    html,
    '<span class="text-3xl font-extrabold text-slate-900 tracking-tight">18</span>',
    '<span class="text-3xl font-extrabold text-slate-900 tracking-tight">{{ count("completed") }}</span>',
    'kpi-done',
  );
  html = replaceOnce(
    html,
    '<span class="text-3xl font-extrabold text-slate-900 tracking-tight">14</span>',
    '<span class="text-3xl font-extrabold text-slate-900 tracking-tight">{{ reviews.length }}</span>',
    'kpi-reviews',
  );
  html = replaceOnce(html, '4.9 / 5', '{{ profile?.rating_average || "—" }} / 5', 'kpi-avg');
  html = replaceOnce(html, '3 nouvelles à traiter', '{{ count("pending") }} nouvelles à traiter', 'new-badge');
  html = replaceInner(
    html,
    '              <div class="divide-y divide-slate-100">',
    '              <!-- Pied de liste : CTA redirection /artisan/requests -->',
    `@for (r of recentRequests(); track r.id) {
                <div class="p-4 sm:p-5 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div class="flex items-start sm:items-center gap-3.5">
                    <div class="w-11 h-11 rounded-full bg-emerald-100 text-brand-700 font-bold flex items-center justify-center shrink-0 text-sm">
                      {{ initialsOf(r.client_name_snapshot) }}
                    </div>
                    <div class="space-y-0.5">
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-slate-900 text-sm">{{ r.client_name_snapshot || 'Client' }}</span>
                        <span [class]="statusBadgeClass(r.status)">{{ statusLabel(r.status) }}</span>
                      </div>
                      <p class="text-sm font-semibold text-slate-800">{{ r.title }}</p>
                      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                        <span>{{ r.city }} {{ r.district }}</span>
                        <span>•</span>
                        <span>{{ r.created_at | date:'d MMM y, HH:mm' }}</span>
                      </div>
                    </div>
                  </div>
                  <a [routerLink]="['/artisan/requests', r.id]" class="px-3.5 py-2 rounded-lg bg-emerald-50 hover:bg-brand-500 hover:text-white text-brand-700 text-xs font-bold transition-colors">
                    Voir la demande
                  </a>
                </div>
              } @empty {
                <p class="p-5 text-sm text-slate-500">Aucune demande pour le moment.</p>
              }`,
    'recent-requests',
  );
  html = replaceOnce(html, 'Voir toutes mes demandes (3 en attente)', 'Voir toutes mes demandes ({{ count("pending") }} en attente)', 'cta-all');
  html = replaceInner(
    html,
    '              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">',
    '            </section>',
    `@for (o of previewOffers(); track o.id) {
                <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white transition-colors">
                  <div class="flex items-center justify-between mb-1.5">
                    <span class="text-[10px] uppercase font-bold text-brand-600 bg-emerald-50 px-2 py-0.5 rounded">{{ profile?.category?.name }}</span>
                    <span class="w-2 h-2 rounded-full bg-emerald-500" [class.bg-slate-300]="!o.is_active" [class.bg-emerald-500]="o.is_active"></span>
                  </div>
                  <h4 class="font-bold text-slate-900 text-sm">{{ o.service.name }}</h4>
                  <p class="text-xs text-slate-500 mt-1">{{ o.service.description || (o.is_active ? 'Visible par les clients' : 'Masqué') }}</p>
                </div>
              } @empty {
                <p class="text-sm text-slate-500 col-span-full">Aucun service configuré.</p>
              }
              </div>`,
    'services-preview',
  );
  html = replaceInner(
    html,
    '              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">',
    '            </section>',
    `@for (rv of recentReviews(); track rv.id) {
                <div class="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2">
                  <div class="flex items-center justify-between">
                    <div class="flex text-amber-400 text-xs">{{ stars(rv.rating) }}</div>
                    <span class="text-[11px] text-slate-400">{{ rv.created_at | date:'d MMM y' }}</span>
                  </div>
                  <p class="text-xs text-slate-700 italic">« {{ rv.comment || 'Sans commentaire' }} »</p>
                  <div class="pt-1 text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <span class="w-5 h-5 rounded-full bg-emerald-200 text-brand-800 text-[10px] flex items-center justify-center font-bold">{{ initialsOf(rv.author_name) }}</span>
                    <span>{{ rv.author_name || 'Client' }}</span>
                  </div>
                </div>
              } @empty {
                <p class="text-sm text-slate-500 col-span-full">Aucun avis pour le moment.</p>
              }
              </div>`,
    'reviews-preview',
  );
  html = replaceOnce(
    html,
    `                <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-brand-600 border border-emerald-200">
                  Vérifié
                </span>`,
    `                <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-brand-600 border border-emerald-200">
                  {{ verificationLabel() }}
                </span>`,
    'verif-badge',
  );
  html = replaceOnce(
    html,
    '<img class="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm" src="https://lh3.googleusercontent.com/aida/AEtjO1VBj28j9SdeFPWTGUJu1gzUXW4V251DhhwS-sXvNOOwHiuOsjPRor32RaH37-rwEkogZfpVIebGagtQV1BjF1A7f9qvuvHdq7i7eN-DNYw6XybG3TNTCOLHgw4jg6xUmXXwn_jSI3XF7ME1BVZJ8KbXFks96S4WTe1tvYkC53Y6iLqZhEc9k8Sg86J_4ZxOkNIMky9LCNSe9tf4613ZlNnV64OD3NP_bNTM8PAhoGp6TFZUzsOJPyxESLQ" alt="Jean K. Dossou">',
    `@if (profile?.photo_url) {
                <img class="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm" [src]="profile?.photo_url || ''" [alt]="profile?.display_name || ''">
                } @else {
                <div class="w-14 h-14 rounded-2xl bg-brand-50 text-brand-700 font-bold flex items-center justify-center border border-slate-200">{{ initialsOf(profile?.display_name) }}</div>
                }`,
    'avatar',
  );
  html = replaceOnce(html, 'Jean K. Dossou', '{{ profile?.display_name || "Votre profil" }}', 'display-name');
  html = replaceOnce(html, 'Plombier sanitaire certifié', '{{ profile?.category?.name || "Catégorie à renseigner" }}', 'cat');
  html = replaceOnce(html, 'Cotonou, Abomey-Calavi & environs', '{{ city() }}', 'city');
  html = replaceOnce(html, '4.9 / 5 <span class="text-amber-500">★</span>', '{{ profile?.rating_average || "—" }} / 5 <span class="text-amber-500">★</span>', 'note');
  html = replaceOnce(html, '14 avis', '{{ profile?.reviews_count || 0 }} avis', 'avis-count');
  html = replaceOnce(html, 'href="#public-profile"', '[routerLink]="profile ? [\'/artisans\', profile.id] : [\'/artisan/profile\']"', 'public');
  html = replaceOnce(
    html,
    `                <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-brand-600 border border-emerald-200">
                  Actif
                </span>`,
    `                <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-brand-600 border border-emerald-200">
                  {{ subscription?.status === 'active' ? 'Actif' : (subscription ? subscription.status : 'Aucun') }}
                </span>`,
    'sub-status',
  );
  html = replaceOnce(html, 'Pack Artisan Pro', '{{ subscription?.plan?.name || "Aucune formule" }}', 'plan');
  html = replaceOnce(html, 'Visible sur Cotonou & Calavi', '{{ city() }}', 'visib');
  html = replaceOnce(html, '30 septembre 2026', '{{ subscription?.ends_at ? (subscription.ends_at | date:"d MMMM y") : "—" }}', 'ends');
  html = replaceOnce(html, 'MTN / Moov Money', 'Paiement direct', 'pay');
  save('dashboard.html', html);
}

function bindRequests() {
  let html = stripPt16(read('requests.html'));
  html = replaceOnce(html, '21 au total', '{{ all.length }} au total', 'total');
  html = replaceOnce(html, 'href="#">\n<span class="">Voir mon profil</span>', 'routerLink="/artisan/profile">\n<span class="">Voir mon profil</span>', 'profil-link');
  html = replaceOnce(html, 'font-bold text-on-surface mt-xxs">3</div>', 'font-bold text-on-surface mt-xxs">{{ count("pending") }}</div>', 'k1');
  html = replaceOnce(html, 'font-bold text-on-surface mt-xxs">2</div>', 'font-bold text-on-surface mt-xxs">{{ count("accepted") }}</div>', 'k2');
  html = replaceOnce(html, 'font-bold text-on-surface mt-xxs">14</div>', 'font-bold text-on-surface mt-xxs">{{ count("completed") }}</div>', 'k3');
  html = replaceOnce(html, 'font-bold text-on-surface mt-xxs">2</div>', 'font-bold text-on-surface mt-xxs">{{ count("rejected") }}</div>', 'k4');
  html = replaceOnce(
    html,
    'placeholder="Rechercher par client, service ou ville..." type="text"/>',
    'placeholder="Rechercher par client, service ou ville..." type="text" [(ngModel)]="q" (ngModelChange)="onFilterChange()"/>',
    'search',
  );
  html = replaceInner(
    html,
    '<div class="flex items-center gap-1 p-1 rounded-lg bg-surface-container-low text-label-sm font-label-sm overflow-x-auto">',
    '</div>\n</div>',
    `<button type="button" [class]="tabClass('')" (click)="setFilter('')">Tous ({{ all.length }})</button>
<button type="button" [class]="tabClass('pending')" (click)="setFilter('pending')"><span class="w-2 h-2 rounded-full bg-amber-500"></span> En attente ({{ count('pending') }})</button>
<button type="button" [class]="tabClass('accepted')" (click)="setFilter('accepted')">Acceptées ({{ count('accepted') }})</button>
<button type="button" [class]="tabClass('completed')" (click)="setFilter('completed')">Terminées ({{ count('completed') }})</button>
<button type="button" [class]="tabClass('rejected')" (click)="setFilter('rejected')">Refusées ({{ count('rejected') }})</button>
<button type="button" [class]="tabClass('cancelled')" (click)="setFilter('cancelled')">Annulées ({{ count('cancelled') }})</button>`,
    'tabs',
  );
  html = replaceOnce(
    html,
    `<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer">
<option value="">Toutes les prestations</option>
<option value="fuite">Réparation de fuite</option>
<option value="chauffe-eau">Installation chauffe-eau</option>
<option value="clim">Installation climatiseur split</option>
<option value="sdb">Rénovation plomberie salle de bain</option>
<option value="debouchage">Dépannage canalisation</option>
</select>`,
    `<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer" [(ngModel)]="serviceId" (ngModelChange)="onFilterChange()">
<option [ngValue]="null">Toutes les prestations</option>
@for (s of serviceOptions(); track s.id) { <option [ngValue]="s.id">{{ s.name }}</option> }
</select>`,
    'svc-filter',
  );
  html = replaceOnce(
    html,
    `<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer">
<option value="ce-mois">Ce mois-ci</option>
<option value="30j">30 derniers jours</option>
<option value="tous">Toutes les dates</option>
</select>`,
    `<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer" [(ngModel)]="period" (ngModelChange)="onFilterChange()">
<option value="ce-mois">Ce mois-ci</option>
<option value="30j">30 derniers jours</option>
<option value="tous">Toutes les dates</option>
</select>`,
    'period',
  );
  html = replaceOnce(
    html,
    `<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer">
<option value="recent">Plus récente d'abord</option>
<option value="ancien">Plus ancienne d'abord</option>
</select>`,
    `<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer" [(ngModel)]="sort" (ngModelChange)="onFilterChange()">
<option value="recent">Plus récente d'abord</option>
<option value="oldest">Plus ancienne d'abord</option>
</select>`,
    'sort',
  );
  html = replaceOnce(
    html,
    'type="button">\n<span class="material-symbols-outlined text-[16px]">restart_alt</span>\n<span class="">Réinitialiser les filtres</span>\n</button>',
    'type="button" (click)="resetFilters()">\n<span class="material-symbols-outlined text-[16px]">restart_alt</span>\n<span class="">Réinitialiser les filtres</span>\n</button>',
    'reset',
  );
  html = replaceInner(
    html,
    '<tbody class="divide-y divide-surface-container text-body-md font-body-md">',
    '</tbody>',
    `@for (r of requests; track r.id) {
<tr class="hover:bg-surface-container-low/60 transition-colors">
<td class="py-4 px-5">
<div class="flex items-center gap-3">
<div class="w-9 h-9 rounded-full bg-primary-fixed text-on-primary-fixed font-bold text-xs flex items-center justify-center shrink-0">{{ initialsOf(r.client_name_snapshot) }}</div>
<div>
<div class="font-semibold text-on-surface">{{ r.client_name_snapshot || 'Client' }}</div>
<span class="font-caption text-caption text-outline">{{ r.status === 'pending' ? 'Contact masqué' : (r.client_phone_snapshot || 'Contact ouvert') }}</span>
</div>
</div>
</td>
<td class="py-4 px-4 font-medium text-on-surface">
<div class="flex flex-col">
<span>{{ r.title }}</span>
<span class="font-caption text-caption text-outline">{{ r.service?.name }}</span>
</div>
</td>
<td class="py-4 px-4 text-on-surface-variant whitespace-nowrap">{{ r.created_at | date:'d MMM y' }}</td>
<td class="py-4 px-4 whitespace-nowrap">{{ r.preferred_date ? (r.preferred_date | date:'d MMM y') : 'Dès que possible' }}</td>
<td class="py-4 px-4 text-on-surface-variant whitespace-nowrap">
<div class="flex items-center gap-1"><span class="material-symbols-outlined text-[16px] text-outline">location_on</span><span>{{ r.city }} {{ r.district }}</span></div>
</td>
<td class="py-4 px-4 whitespace-nowrap"><span [class]="statusBadgeClass(r.status)">{{ statusLabel(r.status) }}</span></td>
<td class="py-4 px-5 text-right whitespace-nowrap">
<div class="inline-flex items-center gap-1.5">
<button type="button" class="px-2.5 py-1.5 rounded-lg font-label-sm text-label-sm font-semibold text-on-surface-variant hover:bg-surface-container-high" (click)="open(r)">Voir</button>
@if (r.status === 'pending') {
<button type="button" class="px-3 py-1.5 rounded-lg font-label-sm text-label-sm font-semibold bg-primary text-on-primary" (click)="accept(r, $event)" [disabled]="busyId === r.id">Accepter</button>
<button type="button" class="px-2.5 py-1.5 rounded-lg font-label-sm text-label-sm font-semibold border border-outline-variant" (click)="reject(r, $event)" [disabled]="busyId === r.id">Refuser</button>
}
</div>
</td>
</tr>
} @empty {
<tr><td colspan="7" class="py-8 px-5 text-center text-on-surface-variant">{{ loaded ? 'Aucune demande pour ces filtres.' : 'Chargement…' }}</td></tr>
}`,
    'tbody',
  );
  html = replaceInner(
    html,
    '<div class="px-5 py-3.5 bg-surface-container-low border-t border-surface-container flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">',
    '</div>\n</section>',
    `<div>Affichage de <span class="font-semibold text-on-surface">{{ filtered.length ? ((page - 1) * pageSize + 1) : 0 }} à {{ Math.min(page * pageSize, filtered.length) }}</span> sur <span class="font-semibold text-on-surface">{{ filtered.length }}</span> demandes</div>
<div class="flex items-center gap-1">
<button type="button" class="px-2.5 py-1 rounded-md border border-outline-variant" [disabled]="page <= 1" (click)="goPage(page - 1)">Précédent</button>
@for (p of pages(); track p) {
<button type="button" class="px-3 py-1 rounded-md" [class]="p === page ? 'bg-primary text-on-primary font-semibold' : 'hover:bg-surface-container-high'" (click)="goPage(p)">{{ p }}</button>
}
<button type="button" class="px-2.5 py-1 rounded-md border border-outline-variant" [disabled]="page >= lastPage()" (click)="goPage(page + 1)">Suivant</button>
</div>
</div>`,
    'pager',
  );
  html = replaceInner(
    html,
    '<section class="lg:hidden flex flex-col gap-md">',
    '<!-- ACCORDÉON TECHNIQUE',
    `@for (r of requests; track r.id) {
<div class="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex flex-col gap-3">
<div class="flex items-start justify-between">
<div class="flex items-center gap-2.5">
<div class="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed font-bold text-sm flex items-center justify-center">{{ initialsOf(r.client_name_snapshot) }}</div>
<div>
<h3 class="font-bold text-on-surface text-sm">{{ r.client_name_snapshot || 'Client' }}</h3>
<p class="font-caption text-caption text-outline">{{ r.created_at | date:'d MMM y' }}</p>
</div>
</div>
<span [class]="statusBadgeClass(r.status)">{{ statusLabel(r.status) }}</span>
</div>
<div class="bg-surface-container-low rounded-lg p-3 text-xs flex flex-col gap-1">
<div class="font-semibold text-on-surface">{{ r.title }}</div>
<div class="text-on-surface-variant">{{ r.city }} {{ r.district }}</div>
</div>
<div class="grid grid-cols-2 gap-2 pt-1">
<button type="button" class="py-2 px-3 rounded-lg border border-outline-variant font-label-sm font-semibold" (click)="open(r)">Voir</button>
@if (r.status === 'pending') {
<button type="button" class="py-2 px-3 rounded-lg bg-primary text-on-primary font-label-sm font-semibold" (click)="accept(r, $event)">Accepter</button>
}
</div>
</div>
} @empty {
<p class="text-sm text-on-surface-variant p-4">Aucune demande.</p>
}
</section>
`,
    'mobile',
  );
  html = html.replace(
    '<!-- ACCORDÉON TECHNIQUE & ÉTATS SYSTÈMES -->',
    `<div class="hidden">
<!-- ACCORDÉON TECHNIQUE & ÉTATS SYSTÈMES -->`,
  );
  html = html.replace(
    '</section>\n</div>\n</main>',
    '</section>\n</div>\n</div>\n</main>',
  );
  html = html.replace('Math.min', 'min');
  // Angular templates cannot use Math.min — add helper later; use lastPage interpolation instead
  html = html.replace(
    '{{ min(page * pageSize, filtered.length) }}',
    '{{ page * pageSize > filtered.length ? filtered.length : page * pageSize }}',
  );
  save('requests.html', html);
}

bindDashboard();
bindRequests();
console.log('core bound');
