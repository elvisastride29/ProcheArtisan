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

function fixNotifications() {
  let html = read('notifications.html');
  const start = html.indexOf('\n              <!-- Corps de la notification -->');
  const end = html.indexOf('        <!-- BLOC ACCORDÉON');
  if (start === -1 || end === -1) throw new Error('notif leftover markers');
  html = html.slice(0, start) + '\n        </div>\n\n<div class="hidden">\n' + html.slice(end);
  html = html.replace('id="empty-state"', 'class="hidden"');
  save('notifications.html', html);
}

function bindProfile() {
  let html = read('profile.html');
  html = replaceOnce(
    html,
    `                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-700 bg-brand-50 border border-brand-200 px-2 py-0.5 rounded-md">
                  Vérifié
                </span>`,
    `                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-700 bg-brand-50 border border-brand-200 px-2 py-0.5 rounded-md">
                  {{ verificationLabel() }}
                </span>`,
    'verif',
  );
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
                    <option value="plombier" selected>Plombier</option>`,
    `<select name="category_id" [(ngModel)]="category_id" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900">
                    <option [ngValue]="null">Choisir une catégorie</option>
                    @for (c of categories; track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
                    <option class="hidden" value="plombier" selected>Plombier</option>`,
    'cat',
  );
  html = replaceOnce(html, 'value="Plomberie & Sanitaire"', '[value]="profile?.category?.name || \'\'" readonly', 'cat-ro');
  html = replaceOnce(html, 'value="Cotonou & Abomey-Calavi"', '[value]="cityLabel()" readonly', 'city');
  html = replaceOnce(
    html,
    `<select class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">
                    <option value="1">Moins d'un an</option>`,
    `<input type="number" name="years" min="0" [(ngModel)]="years_of_experience" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm">
                    <select class="hidden">
                    <option value="1">Moins d'un an</option>`,
    'years',
  );
  html = replaceInner(
    html,
    '<div class="flex flex-wrap gap-2 pt-1">',
    '</div>\n              </div>',
    `<input type="text" name="specialties" [(ngModel)]="specialties" placeholder="Ex : fuite, chauffe-eau" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm">`,
    'specs',
  );
  html = html.replace(
    /<textarea rows="4" class="[^"]+">[\s\S]*?<\/textarea>/,
    '<textarea rows="4" name="description" [(ngModel)]="description" class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm leading-relaxed"></textarea>',
  );
  html = replaceOnce(
    html,
    '<button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-xl shadow-sm shadow-brand-500/25 transition-all">',
    '<button type="submit" [disabled]="loading" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-xl shadow-sm shadow-brand-500/25 transition-all">',
    'submit',
  );
  html = html.replace('href="#"', 'routerLink="/artisan/achievements"');
  html = html.replaceAll('href="#"', 'routerLink="/artisan/services"');
  html = html.replace('3 services actifs configurés pour les demandes directes.', '{{ profile?.services?.length || 0 }} services configurés.');
  html = html.replace('@if (error)', '@if (error)');
  if (!html.includes('{{ error }}')) {
    html = html.replace(
      '<span>Enregistrer les modifications</span>',
      '<span>Enregistrer les modifications</span>\n                @if (error) { <p class="text-xs text-rose-600 w-full">{{ error }}</p> }',
    );
  }
  save('profile.html', html);
}

function bindServices() {
  let html = read('services.html');
  html = html.replace(
    '<header class="sticky top-0 z-20',
    '<header class="hidden sticky top-0 z-20',
  );
  html = replaceOnce(html, '>4 prestations</span>', '>{{ offers.length }} prestations</span>', 'badge');
  html = replaceOnce(
    html,
    '<button class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary transition-all shadow-sm hover:shadow active:scale-[0.99] cursor-pointer">',
    '<button type="button" (click)="showAdd = true" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary transition-all shadow-sm hover:shadow active:scale-[0.99] cursor-pointer">',
    'addbtn',
  );
  html = replaceOnce(html, 'text-display font-display text-on-surface leading-none">4</span>', 'text-display font-display text-on-surface leading-none">{{ offers.length }}</span>', 'kpi1');
  html = replaceOnce(html, 'text-display font-display text-primary leading-none">3</span>', 'text-display font-display text-primary leading-none">{{ activeCount() }}</span>', 'kpi2');
  html = replaceOnce(html, 'text-display font-display text-secondary leading-none">1</span>', 'text-display font-display text-secondary leading-none">{{ inactiveCount() }}</span>', 'kpi3');
  html = replaceOnce(
    html,
    'id="service-search" placeholder="Rechercher un service par titre ou mot-clé..." type="text">',
    'id="service-search" placeholder="Rechercher un service par titre ou mot-clé..." type="text" [(ngModel)]="q">',
    'q',
  );
  html = replaceOnce(
    html,
    `<button class="px-3 py-1.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-on-surface shadow-xs font-semibold">Tous</button>
<button class="px-3 py-1.5 rounded text-label-sm font-label-sm text-on-surface-variant hover:text-on-surface">Actifs (3)</button>
<button class="px-3 py-1.5 rounded text-label-sm font-label-sm text-on-surface-variant hover:text-on-surface">Inactifs (1)</button>`,
    `<button type="button" class="px-3 py-1.5 rounded text-label-sm" [class.bg-surface-container-lowest]="status === ''" [class.font-semibold]="status === ''" (click)="status = ''">Tous</button>
<button type="button" class="px-3 py-1.5 rounded text-label-sm" [class.bg-surface-container-lowest]="status === 'active'" (click)="status = 'active'">Actifs ({{ activeCount() }})</button>
<button type="button" class="px-3 py-1.5 rounded text-label-sm" [class.bg-surface-container-lowest]="status === 'inactive'" (click)="status = 'inactive'">Inactifs ({{ inactiveCount() }})</button>`,
    'tabs',
  );
  html = replaceInner(
    html,
    '<div class="flex flex-col gap-4">',
    '<div class="flex flex-col sm:flex-row items-start gap-4 p-6 rounded-xl bg-surface-container-low border-0 shadow-xs">',
    `@if (error) { <p class="text-sm text-error">{{ error }}</p> }
@if (showAdd) {
<div class="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col sm:flex-row gap-3 items-end">
<select class="flex-1 h-11 px-sm rounded-lg" [(ngModel)]="selected" name="new_service">
<option [ngValue]="0">Choisir un service du catalogue</option>
@for (s of available(); track s.id) { <option [ngValue]="s.id">{{ s.name }}</option> }
</select>
<button type="button" class="h-11 px-5 rounded-lg bg-primary text-on-primary font-semibold" (click)="add()">Ajouter</button>
<button type="button" class="h-11 px-4 rounded-lg border" (click)="showAdd = false">Fermer</button>
</div>
}
@for (o of filtered(); track o.id) {
<div class="flex flex-col lg:flex-row lg:items-center justify-between p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all gap-6">
<div class="flex items-start gap-4 min-w-0">
<div class="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant shrink-0 mt-0.5">
<span class="material-symbols-outlined text-[26px]">home_repair_service</span>
</div>
<div class="flex flex-col gap-1.5 min-w-0">
<div class="flex flex-wrap items-center gap-2.5">
<h3 class="text-title font-title text-on-surface leading-tight">{{ o.service.name }}</h3>
@if (o.is_active) {
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-caption font-caption bg-primary-fixed text-on-primary-fixed-variant font-semibold">Actif</span>
} @else {
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-caption font-caption bg-surface-container-high">Inactif</span>
}
</div>
<p class="text-body-md font-body-md text-on-surface-variant line-clamp-2">{{ o.service.description || 'Prestation visible selon le statut.' }}</p>
</div>
</div>
<div class="flex items-center justify-end gap-2 shrink-0">
<label class="relative inline-flex items-center cursor-pointer mr-2">
<input class="sr-only peer" type="checkbox" [checked]="o.is_active" (change)="toggle(o)">
<div class="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
<span class="ml-2 text-label-sm hidden xl:inline">{{ o.is_active ? 'En ligne' : 'Masqué' }}</span>
</label>
</div>
</div>
} @empty {
<p class="p-6 rounded-xl bg-surface-container-lowest text-on-surface-variant">Aucun service pour le moment. Ajoutez une prestation du catalogue.</p>
}
`,
    'cards',
  );
  save('services.html', html);
}

function bindLocations() {
  let html = read('locations.html').replace('relative pt-16 bg-background min-h-screen', 'flex-1 bg-background');
  html = replaceOnce(html, 'id="btn-open-modal" type="button">', 'id="btn-open-modal" type="button" (click)="showAdd = true">', 'open');
  html = replaceOnce(html, '<div class="font-title text-title font-bold text-on-surface">Godomey</div>', '<div class="font-title text-title font-bold text-on-surface">{{ primary()?.district || primary()?.city || "—" }}</div>', 'pri-name');
  html = replaceOnce(html, 'Abomey-Calavi, Bénin', '{{ primary()?.city || "Aucune zone" }}', 'pri-city');
  html = replaceOnce(html, '6 secteurs actifs', '{{ items.length }} secteurs actifs', 'count');
  html = replaceInner(
    html,
    '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg mb-2xl" id="locations-grid">',
    '<!-- Section informative & Charte Déontologique -->',
    `@for (l of filtered(); track l.id) {
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
<div>
<div class="flex items-start justify-between gap-sm mb-xs">
<div>
<span class="font-caption text-caption uppercase tracking-wider text-outline">{{ l.city }}</span>
<h4 class="font-title text-title font-bold text-on-surface">{{ l.district || l.city }}</h4>
</div>
@if (l.is_primary) {
<span class="px-xs py-[2px] rounded-full bg-primary-fixed text-on-primary-fixed font-caption font-bold">Principale</span>
}
</div>
</div>
<div class="mt-lg pt-sm flex items-center justify-between gap-xs">
@if (!l.is_primary) {
<button type="button" class="font-label-sm text-on-surface-variant hover:text-primary" (click)="makePrimary(l)">Définir comme principale</button>
} @else {
<span class="font-caption text-primary font-semibold">Zone principale</span>
}
<button type="button" class="p-xs rounded-lg hover:bg-error-container text-outline" (click)="remove(l)">
<span class="material-symbols-outlined text-[18px]">delete</span>
</button>
</div>
</div>
} @empty {
<p class="col-span-full p-lg rounded-xl bg-surface-container-lowest">Aucune zone. Ajoutez votre première commune d'intervention.</p>
}
`,
    'grid',
  );
  html = html.replace(
    'class="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 backdrop-blur-sm hidden p-md" id="add-location-modal"',
    'class="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 backdrop-blur-sm p-md" id="add-location-modal" [class.hidden]="!showAdd"',
  );
  html = html.replace('id="btn-close-modal" type="button">', 'id="btn-close-modal" type="button" (click)="showAdd = false">');
  html = html.replace(
    '<form class="px-xl py-md flex flex-col gap-md" id="form-add-zone">',
    '<form class="px-xl py-md flex flex-col gap-md" id="form-add-zone" (ngSubmit)="add()">',
  );
  html = html.replace(
    '<select class="w-full h-11 px-sm bg-surface-container-lowest text-on-surface rounded-lg font-body-sm text-body-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer" id="city-select" required="">',
    '<select class="w-full h-11 px-sm bg-surface-container-lowest text-on-surface rounded-lg" id="city-select" required name="city" [(ngModel)]="city">',
  );
  html = html.replace(
    '<select class="w-full h-11 px-sm bg-surface-container-lowest text-on-surface rounded-lg font-body-sm text-body-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer" id="district-select" required="">\n<option disabled="" selected="" value="">Choisissez d\'abord la commune</option>\n</select>',
    '<input class="w-full h-11 px-sm bg-surface-container-lowest text-on-surface rounded-lg" id="district-select" name="district" [(ngModel)]="district" placeholder="Quartier (facultatif)">',
  );
  if (html.includes('id="district-select" required')) {
    html = html.replace(
      /<select[^>]*id="district-select"[^>]*>[\s\S]*?<\/select>/,
      '<input class="w-full h-11 px-sm bg-surface-container-lowest text-on-surface rounded-lg" name="district" [(ngModel)]="district" placeholder="Quartier (facultatif)">',
    );
  }
  html = html.replace('id="api-docs-panel"', 'class="hidden" id="api-docs-panel"');
  save('locations.html', html);
}

fixNotifications();
bindProfile();
bindServices();
bindLocations();
console.log('rest B1 done');
