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

function bindAchievements() {
  let html = read('achievements.html').replace('relative pt-16 bg-background min-h-screen', 'flex-1 bg-background');
  html = replaceOnce(html, '3 projets', '{{ items.length }} projets', 'badge');
  html = replaceOnce(
    html,
    '<button class="inline-flex items-center justify-center gap-xs px-lg py-xs h-11 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer" type="button">',
    '<button class="inline-flex items-center justify-center gap-xs px-lg py-xs h-11 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer" type="button" (click)="showAdd = true">',
    'add',
  );
  html = replaceOnce(html, 'font-headline-md text-headline-md font-bold text-on-surface">3</span>', 'font-headline-md text-headline-md font-bold text-on-surface">{{ items.length }}</span>', 'k1');
  html = replaceOnce(html, 'font-headline-md text-headline-md font-bold text-on-surface">2</span>', 'font-headline-md text-headline-md font-bold text-on-surface">{{ publishedCount() }}</span>', 'k2');
  html = replaceOnce(html, 'font-headline-md text-headline-md font-bold text-on-surface">1</span>', 'font-headline-md text-headline-md font-bold text-on-surface">{{ draftCount() }}</span>', 'k3');
  html = html.replace('href="#">', 'routerLink="/artisan/profile">');
  html = replaceOnce(
    html,
    'id="search-input" placeholder="Rechercher une réalisation..." type="text">',
    'id="search-input" placeholder="Rechercher une réalisation..." type="text" [(ngModel)]="q">',
    'q',
  );
  html = replaceInner(
    html,
    '<section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">',
    '<!-- 6. MODALE / PANNEAU : AJOUTER UNE RÉALISATION -->',
    `@for (a of filtered(); track a.id) {
<article class="group flex flex-col justify-between rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
<div class="relative w-full h-52 overflow-hidden bg-surface-container">
<img [alt]="a.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" [src]="a.image_url">
<div class="absolute top-3 left-3">
<span class="inline-flex items-center gap-1.5 px-sm py-1 rounded-full bg-surface-container-lowest/90 text-primary font-label-sm font-semibold shadow-sm">{{ a.publication_status === 'published' ? 'Publiée' : 'Brouillon' }}</span>
</div>
</div>
<div class="p-lg flex flex-col gap-sm">
<span class="font-label-sm font-semibold text-primary uppercase">{{ a.service?.name }}</span>
<span class="font-caption text-outline">{{ a.completed_on | date:'d MMM y' }}</span>
<h3 class="font-title text-title text-on-surface font-bold line-clamp-1">{{ a.title }}</h3>
<p class="font-body-sm text-on-surface-variant line-clamp-2">{{ a.description }}</p>
</div>
<div class="px-lg py-sm bg-surface-container-low flex items-center justify-end">
<button type="button" class="p-xs rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container" (click)="confirmDelete(a)">
<span class="material-symbols-outlined text-[20px]">delete</span>
</button>
</div>
</article>
} @empty {
<p class="col-span-full p-xl rounded-xl bg-surface-container-lowest text-on-surface-variant">Aucune réalisation. Ajoutez vos photos de chantiers.</p>
}
</section>
`,
    'grid',
  );
  html = html.replace(
    'class="hidden fixed inset-0 z-50 overflow-y-auto bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-md" id="modal-add-achievement"',
    'class="fixed inset-0 z-50 overflow-y-auto bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-md" id="modal-add-achievement" [class.hidden]="!showAdd"',
  );
  html = html.replace(
    '<form class="p-xl flex flex-col gap-lg max-h-[75vh] overflow-y-auto">',
    '<form class="p-xl flex flex-col gap-lg max-h-[75vh] overflow-y-auto" (ngSubmit)="add()">',
  );
  html = html.replace(
    'id="achievement-title" placeholder="Ex : Installation split climatiseur 1.5 CV" required="" type="text">',
    'id="achievement-title" name="title" [(ngModel)]="title" placeholder="Ex : Installation split climatiseur 1.5 CV" required type="text">',
  );
  html = html.replace(
    'id="achievement-date" type="date" value="2026-03-15">',
    'id="achievement-date" type="date" name="completed_on" [(ngModel)]="completed_on">',
  );
  html = html.replace(
    /<select class="w-full h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary\/20 focus:outline-none shadow-sm" id="achievement-service">[\s\S]*?<\/select>/,
    `<select class="w-full h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest" id="achievement-service" name="service_id" [(ngModel)]="service_id">
<option [ngValue]="null">Aucun service associé</option>
@for (o of offers; track o.id) { <option [ngValue]="o.service.id">{{ o.service.name }}</option> }
</select>`,
  );
  html = html.replace(
    'class="hidden fixed inset-0 z-50 overflow-y-auto bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-md" id="modal-delete-confirm"',
    'class="fixed inset-0 z-50 overflow-y-auto bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-md" id="modal-delete-confirm" [class.hidden]="!pendingDelete"',
  );
  html = html.replace('Glissez-déposez votre photo ou cliquez ici', 'Glissez-déposez votre photo ou cliquez ici');
  if (!html.includes('(change)="onImage')) {
    html = html.replace(
      '<div class="flex flex-col items-center justify-center p-xl rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer text-center group">',
      '<label class="flex flex-col items-center justify-center p-xl rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer text-center group">\n<input type="file" class="hidden" accept="image/*" (change)="onImage($event)">',
    );
    html = html.replace(
      '<span class="font-caption text-caption text-outline mt-0.5">JPG, PNG jusqu\'à 5 Mo. Format horizontal recommandé.</span>\n</div>',
      `<span class="font-caption text-caption text-outline mt-0.5">JPG, PNG jusqu'à 5 Mo. {{ image ? image.name : 'Format horizontal recommandé.' }}</span>\n</label>`,
    );
  }
  save('achievements.html', html);
}

function bindSubscription() {
  let html = read('subscription.html').replace('relative pt-16 bg-background min-h-screen', 'flex-1 bg-background');
  html = replaceOnce(html, '<strong class="text-primary">En règle</strong>', '<strong class="text-primary">{{ statusLabel(current?.status) }}</strong>', 'status');
  html = replaceOnce(html, '<strong class="text-on-surface">15 Octobre 2026</strong>', '<strong class="text-on-surface">{{ current?.ends_at | date:"d MMMM y" }}</strong>', 'next');
  html = replaceOnce(html, 'Plan Professionnel</span>', '{{ current?.plan?.name || "Aucune formule" }}</span>', 'plan-name');
  html = replaceOnce(html, '5 000 FCFA</span>', '{{ current?.plan?.price_amount || 0 }} {{ current?.plan?.currency || "FCFA" }}</span>', 'price');
  html = replaceOnce(html, '>15 Sept. 2024</span>', '>{{ current?.starts_at | date:"d MMM y" }}</span>', 'start');
  html = replaceOnce(html, '>15 Oct. 2026</span>', '>{{ current?.ends_at | date:"d MMM y" }}</span>', 'end');
  html = html.replace(
    '<span class="">Changer de formule</span>',
    '<button type="button" class="contents" (click)="modal = \'change\'"><span>Changer de formule</span></button>',
  );
  html = html.replace(
    'Annuler le renouvellement automatique',
    '<button type="button" (click)="modal = \'cancel\'">Annuler le renouvellement automatique</button>',
  );
  html = replaceInner(
    html,
    '<div class="grid grid-cols-1 lg:grid-cols-3 gap-lg items-stretch">',
    '<!-- SECTION 3',
    `@for (p of plans; track p.id) {
<div class="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-lg shadow-sm hover:shadow-md transition-shadow">
<div>
<div class="flex items-center justify-between mb-sm">
<span class="font-title text-title text-on-surface font-bold">{{ p.name }}</span>
@if (isCurrent(p)) { <span class="px-xs py-xxs rounded bg-primary text-on-primary font-caption">Actuel</span> }
</div>
<p class="font-body-sm text-on-surface-variant mb-md">{{ p.description }}</p>
<div class="flex items-baseline gap-xxs mb-lg">
<span class="font-headline-md text-on-surface font-extrabold">{{ p.price_amount }} {{ p.currency }}</span>
<span class="font-body-sm text-secondary">/ {{ p.duration_days }} j</span>
</div>
<div class="space-y-xs mb-lg">
@for (f of (p.features || []); track f) {
<div class="flex items-start gap-xs"><span class="material-symbols-outlined text-primary text-[18px]">check</span><span class="font-body-sm text-on-surface-variant">{{ f }}</span></div>
}
</div>
</div>
<button type="button" class="w-full h-11 rounded-lg bg-primary text-on-primary font-semibold" (click)="subscribe(p)" [disabled]="isCurrent(p)">{{ isCurrent(p) ? 'Formule actuelle' : 'Souscrire' }}</button>
</div>
}
`,
    'plans',
  );
  html = replaceInner(
    html,
    '<tbody class="divide-y divide-surface-container">',
    '</tbody>',
    `@for (h of history; track h.id) {
<tr class="hover:bg-surface-container-low/50">
<td class="py-md px-md font-mono font-semibold">#SUB-{{ h.id }}</td>
<td class="py-md px-md">{{ h.starts_at | date:'d/MM/y' }} → {{ h.ends_at | date:'d/MM/y' }}</td>
<td class="py-md px-md">{{ h.plan?.name }}</td>
<td class="py-md px-md font-bold">{{ h.plan?.price_amount }} {{ h.plan?.currency }}</td>
<td class="py-md px-md">{{ statusLabel(h.status) }}</td>
<td></td>
</tr>
} @empty {
<tr><td colspan="6" class="py-lg px-md text-on-surface-variant">Aucun historique d'abonnement.</td></tr>
}`,
    'history',
  );
  if (!html.includes('{{ error }}')) {
    html = html.replace('<h1 class="font-headline-lg', '@if (error) { <p class="text-error mb-md">{{ error }}</p> }\n<h1 class="font-headline-lg');
  }
  html = html.replace('id="modal-change', ' [class.hidden]="modal !== \'change\'" id="modal-change');
  html = html.replace('id="modal-cancel', ' [class.hidden]="modal !== \'cancel\'" id="modal-cancel');
  save('subscription.html', html);
}

function bindAccount() {
  let html = read('account.html');
  html = html.replace('id="save-toast" class="hidden items-center', 'id="save-toast" class="items-center" [class.hidden]="!saved"');
  html = html.replace(
    /<img id="avatar-preview"[\s\S]*?class="w-24 h-24 rounded-2xl object-cover ring-4 ring-slate-100 border border-slate-200 shadow-sm">/,
    `@if (photoPreview) {
              <img id="avatar-preview" [src]="photoPreview" class="w-24 h-24 rounded-2xl object-cover ring-4 ring-slate-100 border border-slate-200 shadow-sm" [alt]="auth.user()?.first_name">
              } @else {
              <div class="w-24 h-24 rounded-2xl bg-brand-50 text-brand-700 font-bold text-2xl flex items-center justify-center ring-4 ring-slate-100">{{ initialsOf() }}</div>
              }`,
  );
  html = html.replace('Jean K. Dossou', '{{ auth.user()?.first_name }} {{ auth.user()?.last_name }}');
  html = html.replace('jean.dossou&#64;procheartisan.bj • +229 97 00 12 34', '{{ auth.user()?.email }} • {{ auth.user()?.phone || "Téléphone non renseigné" }}');
  html = html.replace('jean.dossou&#64;procheartisan.bj', '{{ auth.user()?.email }}');
  html = html.replace('+229 97 00 12 34', '{{ auth.user()?.phone || "—" }}');
  html = html.replace('<form id="account-form" class="space-y-5">', '<form id="account-form" class="space-y-5" (ngSubmit)="save()">');
  html = html.replace(
    'id="firstname" value="Jean" required class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-medium text-slate-900 transition-all outline-none">',
    'id="firstname" name="first_name" [(ngModel)]="first_name" required class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-medium text-slate-900 transition-all outline-none">',
  );
  html = html.replace(
    'id="lastname" value="Dossou" required class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-medium text-slate-900 transition-all outline-none">',
    'id="lastname" name="last_name" [(ngModel)]="last_name" required class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-medium text-slate-900 transition-all outline-none">',
  );
  html = html.replace(
    'id="phone" value="97 00 12 34" required class="w-full px-4 py-2.5 text-sm font-medium text-slate-900 outline-none">',
    'id="phone" name="phone" [(ngModel)]="phone" required class="w-full px-4 py-2.5 text-sm font-medium text-slate-900 outline-none">',
  );
  html = html.replace('id="avatar-upload" class="hidden"', 'id="avatar-upload" class="hidden" (change)="onPhoto($event)"');
  html = html.replace('href="#">Mon profil professionnel', 'routerLink="/artisan/profile">Mon profil professionnel');
  html = html.replace('href="#">Sécurité', 'routerLink="/artisan/security">Sécurité');
  html = html.replaceAll('href="#"', 'routerLink="/artisan/profile"');
  if (!html.includes('{{ error }}')) {
    html = html.replace('<span>Enregistrer les modifications</span>', '<span>Enregistrer les modifications</span>\n@if (error) { <p class="text-xs text-rose-600">{{ error }}</p> }');
  }
  save('account.html', html);
}

function bindSettings() {
  let html = read('settings.html');
  html = html.replace('href="#">Sécurité', 'routerLink="/artisan/security">Sécurité');
  html = html.replace('href="#">Mon compte', 'routerLink="/artisan/account">Mon compte');
  html = html.replace('href="#">Mon profil professionnel', 'routerLink="/artisan/profile">Mon profil professionnel');
  html = html.replace(
    'id="successBanner"',
    'id="successBanner" [class.hidden]="!saved"',
  );
  html = html.replace('<form class="space-y-8" id="settingsForm">', '<form class="space-y-8" id="settingsForm" (ngSubmit)="save()">');
  html = html.replace('id="toggle_demandes" name="notify_demandes" type="checkbox"/>', 'id="toggle_demandes" name="notify_demandes" type="checkbox" [(ngModel)]="prefs.notify_demandes"/>');
  html = html.replace('id="toggle_statut" name="notify_status" type="checkbox"/>', 'id="toggle_statut" name="notify_status" type="checkbox" [(ngModel)]="prefs.notify_status"/>');
  html = html.replace('id="toggle_avis" name="notify_reviews" type="checkbox"/>', 'id="toggle_avis" name="notify_reviews" type="checkbox" [(ngModel)]="prefs.notify_reviews"/>');
  html = html.replace('id="toggle_abo" name="notify_subscription" type="checkbox"/>', 'id="toggle_abo" name="notify_subscription" type="checkbox" [(ngModel)]="prefs.notify_subscription"/>');
  html = html.replace('id="toggle_info" name="notify_security" type="checkbox"/>', 'id="toggle_info" name="notify_security" type="checkbox" [(ngModel)]="prefs.notify_security"/>');
  html = html.replace('id="toggle_weekly" name="email_weekly_summary" type="checkbox"/>', 'id="toggle_weekly" name="email_weekly_summary" type="checkbox" [(ngModel)]="prefs.email_weekly_summary"/>');
  html = html.replace('id="toggle_prioritize_main_zone" name="prioritize_main_zone" type="checkbox"/>', 'id="toggle_prioritize_main_zone" name="prioritize_main_zone" type="checkbox" [(ngModel)]="prefs.prioritize_main_zone"/>');
  html = html.replace('name="theme" type="radio" value="system"/>', 'name="theme" type="radio" value="system" [(ngModel)]="prefs.theme"/>');
  html = html.replace('name="theme" type="radio" value="light"/>', 'name="theme" type="radio" value="light" [(ngModel)]="prefs.theme"/>');
  html = html.replace('name="theme" type="radio" value="dark"/>', 'name="theme" type="radio" value="dark" [(ngModel)]="prefs.theme"/>');
  html = html.replace('id="app_language" name="language">', 'id="app_language" name="language" [(ngModel)]="prefs.language">');
  save('settings.html', html);
}

function bindSecurity() {
  let html = read('security.html');
  html = html.replace('href="#">Mon compte', 'routerLink="/artisan/account">Mon compte');
  html = html.replace('href="#">Mon profil professionnel', 'routerLink="/artisan/profile">Mon profil professionnel');
  html = html.replace('id="successBanner" class="hidden', 'id="successBanner" [class.hidden]="!saved" class="');
  html = html.replace('<form id="passwordForm" class="p-6 sm:p-7 space-y-6">', '<form id="passwordForm" class="p-6 sm:p-7 space-y-6" (ngSubmit)="save()">');
  html = html.replace(
    'id="current_password" \n                  name="current_password" \n                  required',
    'id="current_password" name="current_password" required [(ngModel)]="current_password"',
  );
  html = html.replace(
    'id="new_password" \n                    name="new_password" \n                    required',
    'id="new_password" name="password" required [(ngModel)]="password"',
  );
  html = html.replace(
    'id="new_password_confirmation" \n                    name="new_password_confirmation" \n                    required',
    'id="new_password_confirmation" name="password_confirmation" required [(ngModel)]="password_confirmation"',
  );
  if (!html.includes('[(ngModel)]="current_password"')) {
    html = html.replace('name="current_password"', 'name="current_password" [(ngModel)]="current_password"');
    html = html.replace('name="new_password"', 'name="password" [(ngModel)]="password"');
    html = html.replace('name="new_password_confirmation"', 'name="password_confirmation" [(ngModel)]="password_confirmation"');
  }
  html = html.replace('id="sessionsList"', 'id="sessionsList" class="hidden"');
  if (!html.includes('{{ error }}')) {
    html = html.replace('<span>Modifier le mot de passe</span>', '<span>Modifier le mot de passe</span>\n@if (error) { <p class="text-xs text-rose-600 w-full">{{ error }}</p> }');
  }
  save('security.html', html);
}

function bindProfilePreview() {
  let html = read('profile.html');
  html = html.replace(
    /<img src="https:\/\/lh3\.googleusercontent\.com\/aida\/[^"]+" alt="Jean K\. Dossou" class="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-500\/20 shadow-xs shrink-0">/,
    `@if (photoPreview) { <img [src]="photoPreview" [alt]="display_name" class="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-500/20 shadow-xs shrink-0"> } @else { <div class="w-16 h-16 rounded-2xl bg-brand-50 text-brand-700 font-bold flex items-center justify-center">{{ initialsOf() }}</div> }`,
  );
  html = html.replace('<h4 class="text-base font-bold text-navy-900 truncate">Jean K. Dossou</h4>', '<h4 class="text-base font-bold text-navy-900 truncate">{{ display_name || "Votre profil" }}</h4>');
  html = html.replace('Plombier sanitaire certifié', '{{ profile?.category?.name }}');
  html = html.replace('★ 4.9', '★ {{ profile?.rating_average || "—" }}');
  html = html.replace('14 avis vérifiés', '{{ profile?.reviews_count || 0 }} avis vérifiés');
  html = html.replace('12 ans d\'exp.', '{{ years_of_experience || 0 }} ans d\'exp.');
  save('profile.html', html);
}

bindSubscription();
bindAccount();
bindSettings();
bindSecurity();
bindProfilePreview();
console.log('rest C done');
