import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/app/features/public/templates');
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(dir, f), s);

function replaceOnce(src, find, repl) {
  const i = src.indexOf(find);
  if (i === -1) throw new Error('not found: ' + find.slice(0, 80));
  return src.slice(0, i) + repl + src.slice(i + find.length);
}

let home = read('home.html');
home = home.replace(/href="#"/g, 'routerLink="/search"');
home = home.replace(
  'form class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center"',
  'form class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center" (ngSubmit)="goSearch()"',
);
home = home.replace(
  'id="service-query" placeholder="Climatisation, Plomberie..." type="text"/>',
  'id="service-query" placeholder="Climatisation, Plomberie..." type="text" [(ngModel)]="q" name="q"/>',
);
home = home.replace(
  'id="location-query" placeholder="Cotonou, Calavi..." type="text"/>',
  'id="location-query" placeholder="Cotonou, Calavi..." type="text" [(ngModel)]="city" name="city"/>',
);
home = home.replace(
  'type="button">\n<span class="material-symbols-outlined text-xl">search</span>',
  'type="submit">\n<span class="material-symbols-outlined text-xl">search</span>',
);
home = home.replace(
  'Devenir artisan sur la plateforme</span>\n</a>',
  'Devenir artisan sur la plateforme</span>\n</a>',
);
home = home.replace(
  'rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center" routerLink="/search"',
  'rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center" routerLink="/devenir-artisan"',
);
write('home.html', home);

let login = read('login.html');
login = login.replace(
  'id="tab-client"',
  '[class]="tabClass(\'client\')" (click)="tab = \'client\'" id="tab-client"',
);
login = login.replace(
  'id="tab-artisan"',
  '[class]="tabClass(\'artisan\')" (click)="tab = \'artisan\'" id="tab-artisan"',
);
login = login.replace(
  '<form class="space-y-5" id="auth-form">',
  '<form class="space-y-5" id="auth-form" [formGroup]="form" (ngSubmit)="submit()">',
);
login = login.replace(
  'id="identifier" placeholder="Adresse e-mail ou numéro de téléphone" required="" type="text"/>',
  'id="identifier" [placeholder]="tab === \'client\' ? \'Adresse e-mail ou numéro de téléphone\' : \'E-mail professionnel\'" required type="email" formControlName="email"/>',
);
login = login.replace(
  'id="password" placeholder="••••••••••••" required="" type="password"/>',
  'id="password" placeholder="••••••••••••" required [type]="showPassword ? \'text\' : \'password\'" formControlName="password"/>',
);
login = login.replace(
  'id="toggle-pwd-btn" type="button">',
  'id="toggle-pwd-btn" type="button" (click)="showPassword = !showPassword">',
);
login = login.replace(
  'id="toggle-pwd-icon">visibility</span>',
  'id="toggle-pwd-icon">{{ showPassword ? \'visibility_off\' : \'visibility\' }}</span>',
);
login = login.replace(
  'id="submit-btn" type="submit">',
  'id="submit-btn" type="submit" [disabled]="form.invalid || loading">',
);
login = login.replace(
  '</form>\n<!-- Subtle Divider -->',
  `@if (error) { <p class="font-body-sm text-error">{{ error }}</p> }\n</form>\n<!-- Subtle Divider -->`,
);
login = login.replace(
  'Créer un compte Client</span>\n</a>',
  'Créer un compte Client</span>\n</a>',
);
login = login.replace(
  'hover:bg-surface-container font-label-sm text-label-sm text-on-surface transition-colors" href="#">\n<span class="material-symbols-outlined text-base text-primary">person_add</span>',
  'hover:bg-surface-container font-label-sm text-label-sm text-on-surface transition-colors" routerLink="/register/client">\n<span class="material-symbols-outlined text-base text-primary">person_add</span>',
);
login = login.replace(
  'hover:bg-surface-container font-label-sm text-label-sm text-on-surface transition-colors" href="#">\n<span class="material-symbols-outlined text-base text-tertiary">construction</span>',
  'hover:bg-surface-container font-label-sm text-label-sm text-on-surface transition-colors" routerLink="/register/artisan">\n<span class="material-symbols-outlined text-base text-tertiary">construction</span>',
);
login = login.replace(
  'group cursor-pointer">',
  'group cursor-pointer" routerLink="/">',
);
write('login.html', login);

let rc = read('registerClient.html');
rc = rc.replace('<form class="flex flex-col gap-md" id="signupClientForm">', '<form class="flex flex-col gap-md" id="signupClientForm" [formGroup]="form" (ngSubmit)="submit()">');
rc = rc.replace('id="firstName" placeholder="Ex: Marc" required="" type="text"/>', 'id="firstName" placeholder="Ex: Marc" required type="text" formControlName="first_name"/>');
rc = rc.replace('id="lastName" placeholder="Ex: Houessou" required="" type="text"/>', 'id="lastName" placeholder="Ex: Houessou" required type="text" formControlName="last_name"/>');
rc = rc.replace('id="email" placeholder="Ex: marc.houessou@gmail.com" required="" type="email"/>', 'id="email" placeholder="Ex: marc.houessou@gmail.com" required type="email" formControlName="email"/>');
rc = rc.replace('id="phone" placeholder="97 00 00 00 / 95 00 00 00" required="" type="tel"/>', 'id="phone" placeholder="97 00 00 00 / 95 00 00 00" type="tel" formControlName="phone"/>');
rc = rc.replace('id="password" placeholder="••••••••••••" required="" type="password"/>', 'id="password" placeholder="••••••••••••" required [type]="showPassword ? \'text\' : \'password\'" formControlName="password"/>');
rc = rc.replace('id="togglePasswordBtn" type="button">', 'id="togglePasswordBtn" type="button" (click)="showPassword = !showPassword">');
rc = rc.replace('id="confirmPassword" placeholder="••••••••••••" required="" type="password"/>', 'id="confirmPassword" placeholder="••••••••••••" required type="password" formControlName="password_confirmation"/>');
rc = rc.replace('id="cguAccept" required="" type="checkbox"/>', 'id="cguAccept" required type="checkbox" formControlName="accepted"/>');
rc = rc.replace('id="submitBtn" type="submit">', 'id="submitBtn" type="submit" [disabled]="form.invalid || loading">');
rc = rc.replace(
  '</form>\n<div class="pt-xs flex items-center justify-center text-center">',
  `@if (error) { <p class="font-body-sm text-error">{{ error }}</p> }\n</form>\n<div class="pt-xs flex items-center justify-center text-center">`,
);
write('registerClient.html', rc);

let ra = read('registerArtisan.html');
ra = ra.replace(/value="[^"]*"/g, '');
ra = ra.replace('id="step-content-1"', 'id="step-content-1" [class.hidden]="step !== 1"');
ra = ra.replace('id="step-content-2"', 'id="step-content-2" [class.hidden]="step !== 2"');
ra = ra.replace('id="step-content-3"', 'id="step-content-3" [class.hidden]="step !== 3"');
ra = ra.replace('id="step-content-4"', 'id="step-content-4" [class.hidden]="step !== 4"');
ra = ra.replace('id="step-content-5"', 'id="step-content-5" [class.hidden]="step !== 5"');
ra = ra.replace('step-panel hidden flex', 'step-panel flex');
ra = ra.replace('step-panel flex flex-col gap-lg" id="step-content-2"', 'step-panel hidden flex flex-col gap-lg" id="step-content-2"');
// after first replace step 1 lost hidden and we added [class.hidden]
ra = ra.replace(
  '<form class="flex flex-col gap-md"  id="step-content-1">'.trim(),
  '',
);
ra = ra.replace(
  'id="input-prenom"',
  'id="input-prenom" formControlName="first_name"',
);
// more precise form on step 1
ra = ra.replace(
  `<form class="flex flex-col gap-md">
<div class="grid grid-cols-1 sm:grid-cols-2 gap-md">
<div>
<label class="block font-label-md text-label-md text-on-surface mb-xxs" for="input-prenom">`,
  `<form class="flex flex-col gap-md" [formGroup]="form" (ngSubmit)="submitAccount()">
<div class="grid grid-cols-1 sm:grid-cols-2 gap-md">
<div>
<label class="block font-label-md text-label-md text-on-surface mb-xxs" for="input-prenom">`,
);
ra = ra.replace('id="input-nom"', 'id="input-nom" formControlName="last_name"');
ra = ra.replace('id="input-email"', 'id="input-email" formControlName="email"');
ra = ra.replace('id="input-phone"', 'id="input-phone" formControlName="phone"');
ra = ra.replace('id="input-password"', 'id="input-password" formControlName="password"');
ra = ra.replace('id="input-confirm"', 'id="input-confirm" formControlName="password_confirmation"');
ra = ra.replace(/data-step="(\d)"/g, 'data-step="$1" (click)="goToStep($1)"');
ra = ra.replace('id="step-badge"', 'id="step-badge"');
ra = ra.replace('>Étape 2 sur 5</span>', '>Étape {{ step }} sur 5</span>');
ra = ra.replace('id="progress-percentage-label">40%', 'id="progress-percentage-label">{{ step * 20 }}%');
ra = ra.replace('id="progress-bar-fill" style="width: 40%;"', 'id="progress-bar-fill" [style.width.%]="step * 20"');
write('registerArtisan.html', ra);

let search = read('search.html');
search = search.replace(
  '<form class="bg-surface-container-lowest rounded-xl p-3 md:p-4 shadow-md flex flex-col lg:flex-row items-stretch gap-3" id="search-bar-form">',
  '<form class="bg-surface-container-lowest rounded-xl p-3 md:p-4 shadow-md flex flex-col lg:flex-row items-stretch gap-3" id="search-bar-form" (ngSubmit)="search()">',
);
search = search.replace(
  'id="search-trade" placeholder="Ex. Électricien, Frigoriste, Plombier..." type="text" value="Électricien"/>',
  'id="search-trade" placeholder="Ex. Électricien, Frigoriste, Plombier..." type="text" [(ngModel)]="q" name="q"/>',
);
search = search.replace(
  'id="search-location" placeholder="Ex. Akpakpa, Haie Vive, Calavi..." type="text" value="Cotonou (Akpakpa)"/>',
  'id="search-location" placeholder="Ex. Akpakpa, Haie Vive, Calavi..." type="text" [(ngModel)]="city" name="city"/>',
);
search = search.replace(
  '<span class="text-primary font-display text-headline-md">24</span> artisans trouvés',
  '<span class="text-primary font-display text-headline-md">{{ total }}</span> artisans trouvés',
);
const card = `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
@for (a of artisans; track a.id) {
<div class="group bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
<div>
<div class="flex items-start gap-4 mb-4">
<div class="relative shrink-0">
<img class="w-16 h-16 rounded-lg object-cover shadow-sm" [src]="a.photo_url || placeholderPhoto" [alt]="a.display_name"/>
</div>
<div class="flex flex-col flex-1 min-w-0">
<div class="flex items-center justify-between gap-1">
<h3 class="font-title text-title text-on-surface font-bold truncate group-hover:text-primary transition-colors">{{ a.display_name }}</h3>
<div class="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-full shrink-0">
<span class="material-symbols-outlined text-amber-500 text-sm" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-label-sm text-label-sm font-bold text-on-surface">{{ a.rating_average }}</span>
<span class="font-caption text-caption text-secondary">({{ a.reviews_count }})</span>
</div>
</div>
<p class="font-label-sm text-label-sm text-secondary font-medium truncate mt-0.5">{{ a.category?.name }}</p>
<div class="flex items-center gap-1 text-on-surface-variant font-caption text-caption mt-1">
<span class="material-symbols-outlined text-sm text-outline">location_on</span>
<span class="font-semibold text-on-surface">{{ a.primary_location?.city }}</span>
@if (a.primary_location?.district) { <span>({{ a.primary_location?.district }})</span> }
</div>
</div>
</div>
@if (a.is_verified) {
<div class="flex flex-wrap items-center gap-2 mb-4">
<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-primary-fixed/50 text-on-primary-fixed-variant font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">verified</span>
Artisan Vérifié
</span>
</div>
}
</div>
<div class="pt-4 bg-surface-container-low -mx-5 -mb-5 px-5 py-3.5 rounded-b-xl flex items-center justify-between gap-3">
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary">Catégorie</span>
<span class="font-label-md text-label-md font-bold text-on-surface">{{ a.category?.name }}</span>
</div>
<a class="bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm" [routerLink]="['/artisans', a.id]">
<span>Voir le profil</span>
<span class="material-symbols-outlined text-base">arrow_forward</span>
</a>
</div>
</div>
}
@if (loaded && artisans.length === 0) {
<p class="font-body-md text-secondary">Aucun artisan vérifié pour ces critères.</p>
}
@if (error) { <p class="font-body-md text-error">{{ error }}</p> }
</div>`;

const gridStart = search.indexOf('<div class="grid grid-cols-1 md:grid-cols-2 gap-6">');
const pagStart = search.indexOf('<button class="px-3 py-1.5 rounded-lg bg-surface-container-low text-secondary');
if (gridStart === -1 || pagStart === -1) throw new Error('search grid not found ' + gridStart + ' ' + pagStart);
// find parent of pagination - keep pagination visually but unused
const beforePag = search.lastIndexOf('<div', pagStart);
search = search.slice(0, gridStart) + card + '\n' + search.slice(pagStart);
write('search.html', search);

let artisan = read('artisan.html');
artisan = `@if (artisan) {\n` + artisan + `\n} @else if (error) {\n<p class="pt-24 text-center text-error">{{ error }}</p>\n} @else {\n<p class="pt-24 text-center">Chargement du profil…</p>\n}`;
artisan = artisan.replace('Koffi MENSAH', '{{ artisan.display_name }}');
artisan = artisan.replace('Maître Électricien &amp; Spécialiste Énergies Renouvelables', '{{ artisan.category?.name }}');
artisan = artisan.replace('<span class="font-bold">4.9</span>', '<span class="font-bold">{{ artisan.rating_average }}</span>');
artisan = artisan.replace('(48 avis certifiés)', '({{ artisan.reviews_count }} avis)');
artisan = artisan.replace('Cotonou &amp; Abomey-Calavi, Bénin', '{{ artisan.primary_location?.city }} {{ artisan.primary_location?.district }}');
artisan = artisan.replace('href="tel:+22997000000"', '[href]="\'tel:\' + (artisan.contact_phone || \'\')"');
artisan = artisan.replace(
  'src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFm0qLRvTulKStMCUNWYixMix7YcWMMptZoQpP6JLvmlO3Iz92-rIf-QYT7tDXDAouBPaBUsrWDgE4Bywgugy3roqmo6oB02DWTcErMvw883b7UzHKoaP92HCCy5WMWasXqtI8ueOPKSn2DXc6WtkOwaylw0v3BxMGMnxfhhpRx_ROltG_r4gfhue0r06gIzgtvrZzLAwoF63lUGzGZqlebf4h-4vvNbeXRrML1to8mBnHnvywPGq_"',
  '[src]="artisan.photo_url || placeholderPhoto"',
);
artisan = artisan.replace(
  '>Demander une prestation</span>\n</button>',
  '>Demander une prestation</span>\n</button>',
);
artisan = artisan.replace(
  'cursor-pointer">\n<span class="material-symbols-outlined text-title">flash_on</span>',
  'cursor-pointer" type="button" (click)="askService()">\n<span class="material-symbols-outlined text-title">flash_on</span>',
);
write('artisan.html', artisan);

console.log('patched templates');
