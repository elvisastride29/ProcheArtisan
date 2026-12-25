import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/app/features/client/templates');
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const write = (f, html) => {
  fs.writeFileSync(path.join(dir, f), html);
  console.log('bound', f, html.length);
};
function replaceInner(html, startIncl, endExcl, replacement, label) {
  const s = html.indexOf(startIncl);
  if (s === -1) throw new Error('missing start ' + label);
  const startEnd = s + startIncl.length;
  const e = html.indexOf(endExcl, startEnd);
  if (e === -1) throw new Error('missing end ' + label);
  return html.slice(0, startEnd) + '\n' + replacement.trim() + '\n' + html.slice(e);
}
function replaceOnce(html, from, to, label) {
  const i = html.indexOf(from);
  if (i === -1) throw new Error('missing ' + label);
  return html.slice(0, i) + to + html.slice(i + from.length);
}

/* ---------------- artisan ---------------- */
{
  let html = read('artisan.html');
  html = replaceOnce(
    html,
    '<main class="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">',
    '<main class="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">\n@if (artisan) {',
    'main',
  );
  html = html.replace(
    '</main>',
    `} @else {
<p class="p-8 text-slate-500">{{ error || 'Chargement du profil…' }}</p>
<a class="text-[#0d8a58] font-semibold" routerLink="/client/search">Retour à la recherche</a>
}
</main>`,
  );
  html = html.replaceAll('Jean K.', '{{ artisan.display_name }}');
  html = html.replace(
    '<img alt="Portrait professionnel de {{ artisan.display_name }}, artisan plombier qualifié"',
    '<img [alt]="artisan.display_name"',
  );
  html = html.replace(
    /(<img \[alt\]="artisan.display_name" class="w-20 h-20[^"]*" )src="[^"]*"/,
    '$1[src]="artisan.photo_url || \'assets/logo.svg\'"',
  );
  html = html.replace(
    '<span class="">12 ans d\'expérience</span>',
    '<span>{{ artisan.years_of_experience || \'—\' }} ans d\'expérience</span>',
  );
  html = html.replaceAll(
    'Plombier professionnel &amp; Sanitaire agréé',
    '{{ artisan.category?.name }}',
  );
  html = html.replace('<span class="font-bold">4,8</span>', '<span class="font-bold">{{ artisan.rating_average }}</span>');
  html = html.replace('(23 avis certifiés)', '({{ artisan.reviews_count }} avis certifiés)');
  html = html.replace(
    '<span class="font-semibold text-slate-800">Abomey-Calavi &amp; Cotonou</span>',
    '<span class="font-semibold text-slate-800">{{ locationLabel() }}</span>',
  );
  html = html.replace('<h4 class="text-sm font-bold text-slate-900 leading-snug">5 services renseignés</h4>', '<h4 class="text-sm font-bold text-slate-900 leading-snug">{{ (artisan.services || []).length }} services renseignés</h4>');
  html = html.replace('5 prestations vérifiées', '{{ (artisan.services || []).length }} prestations vérifiées');
  html = replaceInner(
    html,
    '<p class="text-sm sm:text-base text-slate-600 leading-relaxed">',
    '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">',
    '{{ artisan.description || \'Artisan vérifié disponible pour vos interventions.\' }}\n</p>\n',
    'about',
  );
  html = replaceInner(
    html,
    '<div class="space-y-3">\n<!-- Service 1 -->',
    '</section>\n<!-- C. Zone d\'intervention -->',
    `@for (s of artisan.services; track s.id) {
@if (s.is_active) {
<div class="group p-4 rounded-xl border border-slate-200 hover:border-[#0d8a58]/40 hover:bg-slate-50/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div class="flex items-start gap-3.5">
<div class="w-10 h-10 rounded-lg bg-[#e8f7f0] text-[#0d8a58] group-hover:bg-[#0d8a58] group-hover:text-white transition-colors flex items-center justify-center shrink-0 mt-0.5">
<span class="material-symbols-outlined text-[20px]">handyman</span>
</div>
<div>
<h3 class="text-sm sm:text-base font-bold text-slate-900">{{ s.service.name }}</h3>
<p class="text-xs sm:text-sm text-slate-500 mt-0.5">{{ s.service.description }}</p>
</div>
</div>
<button type="button" class="shrink-0 inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-lg bg-slate-100 group-hover:bg-[#0d8a58] text-slate-700 group-hover:text-white text-xs sm:text-sm font-semibold transition-colors" (click)="ask()">
<span>Demander</span>
<span class="material-symbols-outlined text-[16px]">chevron_right</span>
</button>
</div>
}
}
</div>
`,
    'services',
  );
  html = replaceInner(
    html,
    '<div class="flex flex-wrap gap-2">',
    '<div class="p-3.5 rounded-lg bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">',
    `@for (l of artisan.locations; track l.id) {
<span class="px-3 py-1 rounded-full text-xs font-semibold shadow-xs" [class]="l.is_primary ? 'bg-[#0d8a58] text-white' : 'bg-slate-100 text-slate-700'">{{ l.city }} {{ l.district }}</span>
} @empty {
<span class="px-3 py-1 rounded-full bg-[#0d8a58] text-white text-xs font-semibold shadow-xs">{{ artisan.primary_location?.city }} {{ artisan.primary_location?.district }}</span>
}
</div>
`,
    'zones',
  );
  html = replaceInner(
    html,
    '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">\n<!-- Photo 1 -->',
    '</section>\n<!-- E. Avis clients certifiés -->',
    `@for (ach of artisan.achievements; track ach.id) {
<div class="group rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col">
<div class="aspect-4/3 overflow-hidden relative">
<img [alt]="ach.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" [src]="ach.image_url">
</div>
<div class="p-3">
<h4 class="text-xs font-bold text-slate-900">{{ ach.title }}</h4>
<p class="text-[11px] text-slate-500 mt-0.5">{{ ach.description }}</p>
</div>
</div>
} @empty {
<p class="text-xs text-slate-500 col-span-full">Aucune réalisation publiée pour le moment.</p>
}
</div>
`,
    'achievements',
  );
  html = html.replace(
    '<span class="text-2xl sm:text-3xl font-black text-[#0d8a58] leading-none block">4,8</span>',
    '<span class="text-2xl sm:text-3xl font-black text-[#0d8a58] leading-none block">{{ artisan.rating_average }}</span>',
  );
  html = html.replace(
    'Basé sur 23 avis vérifiés après interventions réelles.',
    'Basé sur {{ artisan.reviews_count }} avis vérifiés après interventions réelles.',
  );
  html = html.replace('Voir tous les avis (23)', 'Voir tous les avis ({{ artisan.reviews_count }})');
  html = html.replace('(23 avis)', '({{ artisan.reviews_count }} avis)');
  html = replaceInner(
    html,
    '<div class="space-y-4 divide-y divide-slate-100">\n<!-- Review 1 -->',
    '</section>\n</div>\n<!-- STICKY SIDEBAR COLUMN',
    `@for (rv of artisan.reviews; track rv.id) {
<div class="pt-3 space-y-2">
<div class="flex items-center justify-between">
<div class="flex items-center gap-2.5">
<div class="w-8 h-8 rounded-full bg-emerald-100 text-[#0d8a58] font-bold text-xs flex items-center justify-center">{{ (rv.author_name || 'C').charAt(0) }}</div>
<div>
<h4 class="text-xs sm:text-sm font-bold text-slate-900 leading-tight">{{ rv.author_name || 'Client' }}</h4>
</div>
</div>
<span class="text-xs text-slate-400">{{ rv.created_at | date:'d MMM y' }}</span>
</div>
<p class="text-xs font-bold text-amber-600">{{ rv.rating }} / 5</p>
@if (rv.comment) {
<p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ rv.comment }}</p>
}
</div>
} @empty {
<p class="text-xs text-slate-500 pt-3">Aucun avis publié pour le moment.</p>
}
</div>
`,
    'reviews',
  );
  html = html.replaceAll('href="#prestations"', '(click)="ask(); $event.preventDefault()" href="#"');
  html = html.replace(
    '<img alt="{{ artisan.display_name }}" class="w-12 h-12 rounded-lg object-cover ring-1 ring-slate-200" src="https://lh3.googleusercontent.com/aida/AEtjO1VBj28j9SdeFPWTGUJu1gzUXW4V251DhhwS-sXvNOOwHiuOsjPRor32RaH37-rwEkogZfpVIebGagtQV1BjF1A7f9qvuvHdq7i7eN-DNYw6XybG3TNTCOLHgw4jg6xUmXXwn_jSI3XF7ME1BVZJ8KbXFks96S4WTe1tvYkC53Y6iLqZhEc9k8Sg86J_4ZxOkNIMky9LCNSe9tf4613ZlNnV64OD3NP_bNTM8PAhoGp6TFZUzsOJPyxESLQ">',
    '<img [alt]="artisan.display_name" class="w-12 h-12 rounded-lg object-cover ring-1 ring-slate-200" [src]="artisan.photo_url || \'assets/logo.svg\'">',
  );
  html = html.replace('Plombier sanitaire certifié', '{{ artisan.category?.name }}');
  html = html.replace('<span class="">4,8</span>', '<span>{{ artisan.rating_average }}</span>');
  write('artisan.html', html);
}

/* ---------------- newRequest ---------------- */
{
  let html = read('newRequest.html');
  html = html.replace(
    '<div class="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200 text-xs shadow-sm self-start md:self-auto shrink-0">',
    '<div class="hidden items-center gap-1 bg-white p-1 rounded-lg border border-slate-200 text-xs shadow-sm self-start md:self-auto shrink-0">',
  );
  html = replaceOnce(
    html,
    '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="ux-state-form">',
    `@if (artisan) {
<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="ux-state-form">`,
    'formstate',
  );
  html = replaceOnce(
    html,
    '<div class="hidden max-w-2xl mx-auto py-8" id="ux-state-success">',
    `} @else {
<p class="text-slate-600">{{ error || 'Chargement…' }}</p>
<a routerLink="/client/search" class="inline-flex mt-3 text-emerald-700 font-semibold">Choisir un artisan</a>
}
<div class="hidden max-w-2xl mx-auto py-8" id="ux-state-success">`,
    'else',
  );
  html = html.replaceAll('Jean K.', '{{ artisan.display_name }}');
  html = html.replace(
    '<img alt="{{ artisan.display_name }}" class="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-slate-200 shadow-sm" src="https://lh3.googleusercontent.com/aida/AEtjO1VBj28j9SdeFPWTGUJu1gzUXW4V251DhhwS-sXvNOOwHiuOsjPRor32RaH37-rwEkogZfpVIebGagtQV1BjF1A7f9qvuvHdq7i7eN-DNYw6XybG3TNTCOLHgw4jg6xUmXXwn_jSI3XF7ME1BVZJ8KbXFks96S4WTe1tvYkC53Y6iLqZhEc9k8Sg86J_4ZxOkNIMky9LCNSe9tf4613ZlNnV64OD3NP_bNTM8PAhoGp6TFZUzsOJPyxESLQ"/>',
    '<img [alt]="artisan.display_name" class="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-slate-200 shadow-sm" [src]="artisan.photo_url || \'assets/logo.svg\'"/>',
  );
  html = html.replace(
    '<p class="text-xs sm:text-sm font-medium text-slate-600">Plombier professionnel &amp; Sanitaire agréé • 12 ans d\'expérience</p>',
    '<p class="text-xs sm:text-sm font-medium text-slate-600">{{ artisan.category?.name }} • {{ artisan.years_of_experience || \'—\' }} ans d\'expérience</p>',
  );
  html = html.replace(
    'href="#"',
    '[routerLink]="[\'/client/artisans\', artisan.id]"',
  );
  html = html.replace(
    '<form class="space-y-6" id="serviceRequestForm">',
    '<form class="space-y-6" id="serviceRequestForm" [formGroup]="form" (ngSubmit)="submit()">',
  );
  html = replaceInner(
    html,
    '<select class="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 font-medium focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition-shadow appearance-none cursor-pointer" id="service_select">',
    '</select>',
    `<option value="">Choisir un service</option>
@for (s of artisan.services; track s.id) {
@if (s.is_active) {
<option [value]="s.service.id">{{ s.service.name }}</option>
}
}`,
    'services',
  );
  html = html.replace('id="service_select"', 'id="service_select" formControlName="service_id"');
  html = html.replace(
    'id="description_input" maxlength="1000" placeholder="Expliquez ce que vous souhaitez faire réaliser (ex. Fuite sous l\'évier de la cuisine constatée depuis hier soir, robinet d\'arrêt qui goutte, présence d\'humidité au mur...)" rows="4">',
    'id="description_input" formControlName="description" maxlength="1000" placeholder="Expliquez ce que vous souhaitez faire réaliser (ex. Fuite sous l\'évier de la cuisine constatée depuis hier soir, robinet d\'arrêt qui goutte, présence d\'humidité au mur...)" rows="4">',
  );
  html = html.replace(
    '<span class="text-xs font-medium text-slate-500" id="char_counter">0 / 1000</span>',
    '<span class="text-xs font-medium text-slate-500" id="char_counter">{{ (form.controls.description.value || \'\').length }} / 1000</span>',
  );
  html = replaceOnce(
    html,
    '</div>\n</div>\n<!-- SECTION 3: LIEU D\'INTERVENTION -->',
    `<div class="pt-4">
<label class="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Message vocal (optionnel)</label>
<app-voice-recorder (fileChange)="onVoice($event)" />
</div>
</div>
</div>
<!-- SECTION 3: LIEU D'INTERVENTION -->`,
    'voice',
  );
  html = replaceInner(
    html,
    '<select class="w-full pl-3.5 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 font-medium focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 appearance-none cursor-pointer" id="zone_select">',
    '</select>',
    '',
    'zone-opts',
  );
  html = html.replace(
    '<select class="w-full pl-3.5 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 font-medium focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 appearance-none cursor-pointer" id="zone_select">',
    '<input class="w-full pl-3.5 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 font-medium focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600" id="zone_select" formControlName="city" placeholder="Ville">',
  );
  html = html.replace(
    'id="address_input" placeholder="Ex. Près de l\'église catholique de Godomey, 2e von à droite" type="text"/>',
    'id="address_input" formControlName="district" placeholder="Ex. Près de l\'église catholique de Godomey, 2e von à droite" type="text"/>',
  );
  html = replaceOnce(
    html,
    '<span>Cette préférence est transmise à titre indicatif. L\'artisan conviendra avec vous de l\'heure exacte.</span>\n</div>\n</div>\n<!-- SECTION 5: PHOTOS OU PIÈCES JOINTES (OPTIONNEL) -->',
    `<span>Cette préférence est transmise à titre indicatif. L'artisan conviendra avec vous de l'heure exacte.</span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
<label class="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Date souhaitée
<input class="mt-1.5 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm" type="date" formControlName="preferred_date"/>
</label>
<label class="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Heure
<input class="mt-1.5 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm" type="time" formControlName="preferred_time"/>
</label>
</div>
</div>
<!-- SECTION 5: PHOTOS OU PIÈCES JOINTES (OPTIONNEL) -->`,
    'datetime',
  );
  html = replaceInner(
    html,
    '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3" id="photo_previews_grid">',
    '</div>\n</div>\n<!-- Bouton de soumission mobile -->',
    `@for (p of photoPreviews(); track p.name) {
<div class="relative group rounded-lg overflow-hidden border border-slate-200 aspect-square bg-slate-100">
<img [alt]="p.name" class="w-full h-full object-cover" [src]="p.url"/>
<button class="absolute top-1.5 right-1.5 bg-slate-900/70 hover:bg-rose-600 text-white p-1 rounded-full text-xs transition-colors" type="button" (click)="removePhoto(p.name)">
<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
</button>
<span class="absolute bottom-1 left-1.5 text-[10px] bg-slate-900/60 text-white px-1.5 py-0.5 rounded font-mono truncate max-w-[80%]">{{ p.name }}</span>
</div>
}
<label class="border-2 border-dashed border-slate-300 hover:border-emerald-600 rounded-lg aspect-square flex flex-col items-center justify-center p-3 text-center cursor-pointer bg-slate-50 hover:bg-emerald-50/20 transition-colors">
<svg class="w-6 h-6 text-slate-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
<span class="text-xs font-semibold text-slate-700">+ Ajouter</span>
<span class="text-[10px] text-slate-400 mt-0.5">JPG, PNG, WEBP (max 2 Mo)</span>
<input accept="image/jpeg,image/png,image/webp" class="sr-only" type="file" multiple (change)="onPhotos($event)"/>
</label>
</div>
`,
    'photos',
  );
  html = html.replace('id="btn-submit-mobile" type="submit"', 'id="btn-submit-mobile" type="submit" [disabled]="loading"');
  html = html.replace('<span>Envoyer ma demande à {{ artisan.display_name }}.</span>', '<span>Envoyer ma demande à {{ artisan.display_name }}</span>');
  html = html.replace('id="summary_service">Réparation de fuite d\'eau</span>', 'id="summary_service">{{ selectedServiceName() }}</span>');
  html = html.replace('id="summary_location">Abomey-Calavi — Godomey</span>', 'id="summary_location">{{ form.controls.city.value }} {{ form.controls.district.value }}</span>');
  html = html.replace('id="summary_date">Au plus vite (Urgent)</span>', 'id="summary_date">{{ form.controls.preferred_date.value || \'Au plus vite\' }} {{ form.controls.preferred_time.value }}</span>');
  html = html.replace('id="summary_photos">1 photo jointe</span>', 'id="summary_photos">{{ photos.length }} photo{{ photos.length > 1 ? \'s\' : \'\' }} jointe{{ photos.length > 1 ? \'s\' : \'\' }}</span>');
  html = html.replace('id="btn-submit-desktop" type="button"', 'id="btn-submit-desktop" type="button" (click)="submit()" [disabled]="loading"');
  html = html.replace(
    '<span class="font-bold text-slate-900">{{ artisan.display_name }} (Plombier certifié)</span>',
    '<span class="font-bold text-slate-900">{{ artisan.display_name }} ({{ artisan.category?.name }})</span>',
  );
  html = replaceOnce(
    html,
    '<div class="pt-3 border-t border-slate-100">\n<button class="w-full py-3.5 bg-emerald-700',
    `@if (error) { <p class="text-sm text-rose-600 pb-2">{{ error }}</p> }
<div class="pt-3 border-t border-slate-100">
<button class="w-full py-3.5 bg-emerald-700`,
    'err',
  );
  write('newRequest.html', html);
}

/* ---------------- requestDetail ---------------- */
{
  let html = read('requestDetail.html');
  html = replaceOnce(
    html,
    '<main class="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">',
    '<main class="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">\n@if (item) {',
    'main',
  );
  html = html.replace(
    '</main>',
    `} @else {
<p class="text-slate-500">{{ error || 'Chargement…' }}</p>
}
</main>`,
  );
  html = html.replace(
    '<div class="inline-flex items-center bg-slate-200/80 p-1 rounded-xl gap-1 text-xs self-start sm:self-auto overflow-x-auto max-w-full">',
    '<div class="hidden inline-flex items-center bg-slate-200/80 p-1 rounded-xl gap-1 text-xs self-start sm:self-auto overflow-x-auto max-w-full">',
  );
  html = html.replace(
    '<a class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0D8A58] transition-colors group" href="#">',
    '<a class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0D8A58] transition-colors group" routerLink="/client/requests">',
  );
  html = html.replace('#PA-2026-00125', '#DEM-{{ item.id }}');
  html = html.replace(
    'Envoyée le 10 septembre 2026 à 14h30',
    'Envoyée le {{ item.created_at | date:\'d MMMM y à HH:mm\' }}',
  );
  html = html.replace(
    '<h1 class="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">Demande de prestation sanitaire</h1>',
    '<h1 class="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">{{ item.title }}</h1>',
  );
  html = html.replace(
    '<p class="text-xs sm:text-sm text-slate-600 max-w-2xl">Réparation de canalisation sous évier et remplacement de vanne d\'arrêt principale</p>',
    '<p class="text-xs sm:text-sm text-slate-600 max-w-2xl">{{ item.service?.name }}</p>',
  );
  html = html.replace('id="main-status-text">Demande acceptée</span>', 'id="main-status-text">{{ statusLabel(item.status) }}</span>');
  html = html.replaceAll('Jean K.', '{{ item.artisan_profile?.display_name }}');
  html = replaceOnce(
    html,
    '<!-- Carte Profil de l\'artisan -->',
    `<app-request-chat [requestId]="item.id" apiRole="client" />
<!-- Carte Profil de l'artisan -->`,
    'chat',
  );
  html = html.replace(
    '<button class="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors text-xs sm:text-sm font-semibold shrink-0" type="button">',
    '<a class="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors text-xs sm:text-sm font-semibold shrink-0" [routerLink]="[\'/client/artisans\', item.artisan_profile?.id]">',
  );
  html = html.replace('<span>Voir le profil public</span>\n</button>', '<span>Voir le profil public</span>\n</a>');
  html = html.replace(
    '<p class="text-xs sm:text-sm font-semibold text-slate-900">\n              Réparation d\'une fuite d\'eau <span class="text-xs text-slate-500 font-normal">(Diagnostic approfondi, canalisation apparente / encastrée &amp; robinetterie)</span>\n</p>',
    '<p class="text-xs sm:text-sm font-semibold text-slate-900">{{ item.service?.name }}</p>',
  );
  html = replaceInner(
    html,
    '<div class="p-4 bg-slate-50 rounded-xl text-slate-700 text-xs sm:text-sm leading-relaxed border border-slate-100">',
    '</div>\n</div>\n<!-- Lieu & Créneau -->',
    `{{ item.description || '—' }}
@if (item.has_voice) {
<div class="mt-3"><app-request-voice-player [requestId]="item.id" apiRole="client" /></div>
}
</div>
`,
    'desc',
  );
  html = html.replace(
    '<p class="text-xs sm:text-sm font-bold text-slate-900">Abomey-Calavi — Godomey</p>\n<p class="text-xs text-slate-500">Près de l\'église catholique de Godomey, 2e rue après la pharmacie</p>',
    '<p class="text-xs sm:text-sm font-bold text-slate-900">{{ item.city }} {{ item.district }}</p>',
  );
  html = html.replace(
    '<p class="text-xs sm:text-sm font-bold text-slate-900">Jeudi 12 septembre 2026</p>\n<p class="text-xs text-slate-500">Après-midi (entre 14h00 et 17h00)</p>',
    '<p class="text-xs sm:text-sm font-bold text-slate-900">{{ item.preferred_date || \'À convenir\' }}</p>\n<p class="text-xs text-slate-500">{{ item.preferred_time || \'Horaire à convenir avec l\\\'artisan\' }}</p>',
  );
  html = replaceInner(
    html,
    '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">\n<div class="group relative rounded-xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer aspect-video">',
    '</div>\n</div>\n</div>\n</div>\n<!-- Barre d\'action inférieure -->',
    `@for (url of item.photo_urls; track url) {
<div class="group relative rounded-xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer aspect-video">
<img alt="Photo jointe" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" [src]="url"/>
</div>
} @empty {
<p class="text-xs text-slate-500">Aucune photo jointe.</p>
}
</div>
</div>
`,
    'photos',
  );
  html = html.replace(
    '<span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Photos jointes au dossier (2)</span>',
    '<span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Photos jointes au dossier ({{ item.photo_urls.length }})</span>',
  );
  html = html.replace(
    'id="btn-cancel-request" type="button">',
    'id="btn-cancel-request" type="button" (click)="cancel()" [class.hidden]="!canCancel()">',
  );
  html = html.replace(
    'id="btn-complete-request" type="button">',
    'id="btn-complete-request" type="button" class="hidden">',
  );
  html = replaceOnce(
    html,
    '<div class="flex items-center gap-3 w-full sm:w-auto justify-end">',
    `@if (canCancel()) {
<input class="flex-1 h-10 px-3 rounded-lg border border-slate-200 text-sm" [(ngModel)]="cancelReason" name="cancelReason" placeholder="Motif (facultatif)" />
}
@if (item.can_leave_review) {
<div class="flex flex-col gap-2 w-full">
<select class="h-10 px-3 rounded-lg border border-slate-200 text-sm" [(ngModel)]="rating" name="rating">
<option [ngValue]="5">5 / 5</option>
<option [ngValue]="4">4 / 5</option>
<option [ngValue]="3">3 / 5</option>
<option [ngValue]="2">2 / 5</option>
<option [ngValue]="1">1 / 5</option>
</select>
<textarea class="min-h-20 p-3 rounded-lg border border-slate-200 text-sm" [(ngModel)]="comment" name="comment" placeholder="Commentaire (facultatif)"></textarea>
<button type="button" class="h-10 px-4 rounded-xl bg-[#0D8A58] text-white text-sm font-semibold" (click)="review()">Publier l’avis</button>
</div>
}
@if (error) { <p class="text-sm text-rose-600">{{ error }}</p> }
<div class="flex items-center gap-3 w-full sm:w-auto justify-end">`,
    'actions',
  );
  html = html.replace('id="progress-percent-label">75%</span>', 'id="progress-percent-label">{{ progressPercent() }}%</span>');
  html = html.replace(
    'id="progress-bar-fill" style="width: 75%;">',
    'id="progress-bar-fill" [style.width.%]="progressPercent()">',
  );
  html = html.replace('<span class="font-bold text-slate-900">Marc Houssou</span>', '<span class="font-bold text-slate-900">{{ item.client_name_snapshot }}</span>');
  html = html.replace('<span class="font-bold text-slate-900">+229 97 12 34 56</span>', '<span class="font-bold text-slate-900">{{ item.client_phone_snapshot || \'—\' }}</span>');
  html = html.replace(
    '<span class="font-semibold text-slate-700 truncate ml-2">marc.houssou&#64;email.bj</span>',
    '<span class="font-semibold text-slate-700 truncate ml-2">{{ item.client_email_snapshot || \'—\' }}</span>',
  );
  html = html.replace(
    'Les travaux sont en cours de planification avec {{ item.artisan_profile?.display_name }}.',
    '{{ statusContext() }}',
  );
  write('requestDetail.html', html);
}

/* ---------------- settings ---------------- */
{
  let html = read('settings.html');
  html = html.replace(
    '<div id="toastNotification" class="hidden mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between shadow-sm transition-all duration-300">',
    '<div id="toastNotification" class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between shadow-sm transition-all duration-300" [class.hidden]="!saved">',
  );
  html = html.replace(
    '<form id="settingsForm" class="space-y-6">',
    `<form id="settingsForm" class="space-y-6" (ngSubmit)="save()">
<div class="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
<div class="p-6 border-b border-slate-100">
<h2 class="text-base font-bold text-slate-900">Identité</h2>
<p class="text-xs text-slate-500 mt-0.5">Mettez à jour vos informations personnelles.</p>
</div>
<div class="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
<label class="text-sm font-semibold text-slate-900">Prénom
<input class="mt-1 w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm" name="first_name" [(ngModel)]="firstName"/>
</label>
<label class="text-sm font-semibold text-slate-900">Nom
<input class="mt-1 w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm" name="last_name" [(ngModel)]="lastName"/>
</label>
<label class="text-sm font-semibold text-slate-900 sm:col-span-2">Téléphone
<input class="mt-1 w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm" name="phone" [(ngModel)]="phone"/>
</label>
</div>
</div>
<div class="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
<div class="p-6 border-b border-slate-100">
<h2 class="text-base font-bold text-slate-900">Sécurité</h2>
<p class="text-xs text-slate-500 mt-0.5">Modifiez votre mot de passe.</p>
</div>
<div class="p-6 grid grid-cols-1 gap-4">
<label class="text-sm font-semibold text-slate-900">Mot de passe actuel
<input class="mt-1 w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm" type="password" name="current_password" [(ngModel)]="currentPassword" autocomplete="current-password"/>
</label>
<label class="text-sm font-semibold text-slate-900">Nouveau mot de passe
<input class="mt-1 w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm" type="password" name="password" [(ngModel)]="password" autocomplete="new-password"/>
</label>
<label class="text-sm font-semibold text-slate-900">Confirmation
<input class="mt-1 w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm" type="password" name="password_confirmation" [(ngModel)]="passwordConfirmation" autocomplete="new-password"/>
</label>
</div>
</div>
@if (error) { <p class="text-sm text-rose-600">{{ error }}</p> }`,
  );
  html = html.replace(
    '<input type="checkbox" name="notifications_requests" id="notif-demandes" checked class="sr-only peer">',
    '<input type="checkbox" name="notifications_requests" id="notif-demandes" class="sr-only peer" [(ngModel)]="prefs.notifications_requests">',
  );
  html = html.replace(
    '<input type="checkbox" name="notifications_reviews" id="notif-avis" checked class="sr-only peer">',
    '<input type="checkbox" name="notifications_reviews" id="notif-avis" class="sr-only peer" [(ngModel)]="prefs.notifications_reviews">',
  );
  html = html.replace(
    '<input type="checkbox" name="notifications_account" id="notif-compte" checked class="sr-only peer">',
    '<input type="checkbox" name="notifications_account" id="notif-compte" class="sr-only peer" [(ngModel)]="prefs.notifications_account">',
  );
  html = html.replace(
    '<input type="checkbox" name="email_communications" id="comms-email" checked class="sr-only peer">',
    '<input type="checkbox" name="email_communications" id="comms-email" class="sr-only peer" [(ngModel)]="prefs.email_communications">',
  );
  html = html.replace(
    '<input type="checkbox" name="location_enabled" id="location-toggle" class="sr-only peer">',
    '<input type="checkbox" name="location_enabled" id="location-toggle" class="sr-only peer" [(ngModel)]="prefs.location_enabled">',
  );
  html = html.replace(
    'id="submitBtn" \n                \n                disabled \n                class="',
    'id="submitBtn" type="submit" class="',
  );
  html = html.replace('disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed ', '');
  write('settings.html', html);
}

console.log('details bound');
