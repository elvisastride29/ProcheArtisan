// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full max-w-7xl mx-auto gap-lg mt-lg">

<div class="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
<div>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Trouver un artisan</h1>
<p class="text-sm sm:text-base text-secondary mt-1">Recherchez un professionnel selon votre besoin et votre zone d'intervention.</p>
</div>

<div class="hidden inline-flex items-center bg-surface-container-lowest border border-outline-variant/30 rounded-lg p-1 shadow-sm text-xs self-start md:self-auto">
<span class="text-slate-400 font-semibold px-2">Aperçu :</span>
<button class="px-2.5 py-1 rounded font-medium bg-brand-500 text-white transition-all" id="tabNominal">24 Artisans trouvés</button>
<button class="px-2.5 py-1 rounded font-medium text-slate-600 hover:text-on-surface transition-all" id="tabInitial">État initial</button>
<button class="px-2.5 py-1 rounded font-medium text-slate-600 hover:text-on-surface transition-all" id="tabEmpty">Aucun résultat</button>
<button class="px-2.5 py-1 rounded font-medium text-slate-600 hover:text-on-surface transition-all" id="tabLoading">Chargement (Skeleton)</button>
<button class="px-2.5 py-1 rounded font-medium text-slate-600 hover:text-on-surface transition-all" id="tabError">Erreur API</button>
</div>
</div>

<section class="bg-surface-container-lowest rounded-2xl border border-surface-border p-4 sm:p-5 shadow-sm mb-6">
<form class="flex flex-col lg:flex-row items-stretch lg:items-center gap-3" id="searchForm" data-submit="${vm.act(($event) => { vm.apply(); })}">

<div class="flex-1 relative">
<div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<input class="w-full pl-10 pr-4 py-3 bg-slate-50 focus:bg-surface-container-lowest text-on-surface placeholder-slate-400 rounded-xl border border-outline-variant/30 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm font-medium transition-all outline-none" id="inputQuery" name="q" placeholder="Ex. Plombier, électricien, réparation de climatiseur..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); })}"/>
<span class="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded hidden sm:inline-block">Métier ou service</span>
</div>
<div class="hidden lg:block w-px h-8 bg-slate-200 self-center">
</div>

<div class="w-full lg:w-72 relative">
<div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-brand-600">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke-linecap="round" stroke-linejoin="round">
</path>
<path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<input class="w-full pl-10 pr-4 py-3 bg-slate-50 focus:bg-surface-container-lowest text-on-surface placeholder-slate-400 rounded-xl border border-outline-variant/30 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm font-medium transition-all outline-none" id="inputLocation" name="city" placeholder="Ex. Cotonou, Abomey-Calavi..." type="text" data-value="${vm.city ?? ''}" data-input="${vm.act(($event) => { vm.city = vm.typed(vm.city, $event.target.value); })}"/>
<span class="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded hidden sm:inline-block">Zone</span>
</div>

<button class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-sm hover:shadow transition-all shadow-brand-500/20 shrink-0" type="submit">
<svg class="w-4 h-4 stroke-current" fill="none" stroke-width="2.5" viewBox="0 0 24 24">
<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
<span>Rechercher</span>
</button>
</form>

<div class="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
<span class="text-slate-400 font-medium">Recherches courantes :</span>
<button class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors" type="button" data-click="${vm.act(($event) => { vm.suggest('Plomberie'); })}">Plomberie</button>
<button class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors" type="button" data-click="${vm.act(($event) => { vm.suggest('Électricité'); })}">Électricité</button>
<button class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors" type="button" data-click="${vm.act(($event) => { vm.suggest('Climatisation'); })}">Climatisation</button>
<button class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors" type="button" data-click="${vm.act(($event) => { vm.suggest('Menuiserie'); })}">Menuiserie</button>
</div>
</section>

<section class="bg-surface-container-lowest rounded-xl border border-surface-border p-4 shadow-sm mb-6">
<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

<div class="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-3 flex-1">

<div class="flex flex-col gap-1 min-w-[160px]">
<label class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Métier</label>
<div class="relative">
<select class="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-outline-variant/30 text-slate-800 text-xs font-semibold rounded-lg pl-3 pr-8 py-2 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-colors cursor-pointer" id="filterTrade" name="category_id" data-value="${vm.categoryId ?? ''}" data-change="${vm.act(($event) => { vm.categoryId = vm.typed(vm.categoryId, $event.target.value); vm.apply(); })}">
<option value="">Tous les métiers</option>
${vm.each(vm.categories).map((c, $index) => html`
<option value="${c.id}">${c.name}</option>
`)}
</select>
<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
</path>
</svg>
</div>
</div>
</div>

<div class="flex flex-col gap-1 min-w-[160px]">
<label class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Zone / Ville</label>
<div class="relative">
<select class="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-outline-variant/30 text-slate-800 text-xs font-semibold rounded-lg pl-3 pr-8 py-2 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-colors cursor-pointer" id="filterZone" name="zone" data-value="${vm.zoneKey ?? ''}" data-change="${vm.act(($event) => { vm.zoneKey = vm.typed(vm.zoneKey, $event.target.value); vm.onZoneChange(); })}">
<option value="">Toutes les zones</option>
<option value="Cotonou">Cotonou (Littoral)</option>
<option value="Abomey-Calavi">Abomey-Calavi (Atlantique)</option>
<option value="Porto-Novo">Porto-Novo (Ouémé)</option>
<option value="Ouidah">Ouidah</option>
<option value="Sèmè-Podji">Sèmè-Podji</option>
<option value="autre">Autre localité</option>
</select>
${(vm.customCity) ? html`
<input class="mt-2 w-full px-3 py-2 bg-slate-50 border border-outline-variant/30 rounded-lg text-xs font-medium" name="custom_city" placeholder="Saisir une ville" data-value="${vm.city ?? ''}" data-change="${vm.act(($event) => { vm.apply(); })}" data-input="${vm.act(($event) => { vm.city = vm.typed(vm.city, $event.target.value); })}"/>
` : ''}
<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
</path>
</svg>
</div>
</div>
</div>

<div class="flex flex-col gap-1 min-w-[140px]">
<label class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Note minimale</label>
<div class="relative">
<select class="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-outline-variant/30 text-slate-800 text-xs font-semibold rounded-lg pl-3 pr-8 py-2 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-colors cursor-pointer" id="filterRating" name="min_rating" data-value="${vm.minRating ?? ''}" data-change="${vm.act(($event) => { vm.minRating = vm.typed(vm.minRating, $event.target.value); vm.apply(); })}">
<option value="">Toutes les notes</option>
<option value="4">4 étoiles et plus (★ 4.0+)</option>
<option value="3">3 étoiles et plus (★ 3.0+)</option>
<option value="2">2 étoiles et plus (★ 2.0+)</option>
</select>
<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
</path>
</svg>
</div>
</div>
</div>

<div class="flex flex-col gap-1 min-w-[130px]">
<label class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Disponibilité</label>
<div class="relative">
<select class="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-outline-variant/30 text-slate-800 text-xs font-semibold rounded-lg pl-3 pr-8 py-2 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-colors cursor-pointer" id="filterAvailability" name="online" data-value="${vm.onlineOnly ?? ''}" data-change="${vm.act(($event) => { vm.onlineOnly = vm.typed(vm.onlineOnly, $event.target.value); vm.apply(); })}">
<option value="${false}">Tous</option>
<option value="${true}">En ligne maintenant</option>
</select>
<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
</path>
</svg>
</div>
</div>
</div>

<div class="flex items-center gap-2 pt-4 sm:pt-4 lg:pt-5">
<p class="text-xs font-medium text-slate-600">Les profils listés sont des artisans publics déjà contrôlés.</p>
</div>
</div>

<div class="flex items-center justify-end pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
<button class="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-slate-800 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition-colors" type="button" data-click="${vm.act(($event) => { vm.reset(); })}">
<svg class="w-4 h-4 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
<span>Réinitialiser</span>
</button>
</div>
</div>
</section>



<div class="space-y-6${(!vm.loaded || !!vm.error || vm.artisans.length === 0) ? ' hidden' : ''}" id="viewNominal">

<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 border-b border-outline-variant/30/80">
<div class="flex items-center gap-2">
<h2 class="text-base sm:text-lg font-bold text-on-surface">Artisans trouvés</h2>
<span class="bg-brand-50 text-brand-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-brand-100">${vm.total} professionnel${vm.total > 1 ? 's' : ''}</span>
<span class="text-xs text-slate-400 hidden md:inline">${vm.city ? '• ' + vm.city : (vm.activeFilters() ? '• Filtres actifs' : '• Tous les profils publics')}</span>
</div>
<div class="flex items-center gap-2">
<label class="text-xs font-medium text-secondary whitespace-nowrap" for="sortBy">Trier par :</label>
<div class="relative">
<select class="appearance-none bg-surface-container-lowest border border-outline-variant/30 text-slate-800 text-xs font-semibold rounded-lg pl-3 pr-8 py-1.5 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-colors cursor-pointer" id="sortBy" name="sort" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.apply(); })}">
<option value="featured">Pertinence</option>
<option value="rating">Mieux notés</option>
<option value="reviews">Plus d’avis</option>
</select>
<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
</path>
</svg>
</div>
</div>
</div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
${vm.each(vm.artisans).length ? vm.each(vm.artisans).map((a, $index) => html`
<article class="bg-surface-container-lowest rounded-2xl border border-surface-border p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between group">
<div>
<div class="flex items-start gap-3.5">
<div class="relative shrink-0">
${(a.photo_url) ? html`
<img class="w-14 h-14 rounded-xl object-cover ring-2 ring-slate-100" alt="${a.display_name}" src="${vm.url(a.photo_url)}"/>
` : html`
<div class="w-14 h-14 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold ring-2 ring-slate-100">${a.display_name.charAt(0)}</div>
`}
</div>
<div class="flex-1 min-w-0">
<div class="flex items-center gap-1.5">
<h3 class="font-bold text-on-surface text-base leading-snug truncate group-hover:text-brand-600 transition-colors">${a.display_name}</h3>
${(a.is_verified) ? html`
<span class="inline-flex items-center text-brand-600" title="Artisan certifié et identité vérifiée">
<svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path clip-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fill-rule="evenodd"></path></svg>
</span>
` : ''}
</div>
<p class="text-xs font-semibold text-slate-600 mt-0.5">${a.category?.name}</p>
<div class="flex items-center gap-2 mt-1 text-xs">
<div class="flex items-center text-amber-500 font-bold">
<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
<span class="ml-1 text-slate-800 font-bold">${a.rating_average}</span>
</div>
<span class="text-slate-300">•</span>
<span class="text-secondary">${a.reviews_count} avis</span>
</div>
</div>
</div>
<div class="flex items-center gap-1.5 text-xs text-secondary mt-3">
<svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
<span>${a.primary_location?.city} ${a.primary_location?.district}</span>
</div>
<p class="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">${a.description || 'Artisan vérifié disponible pour intervention.'}</p>
</div>
<div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
<a class="px-4 py-2 rounded-lg border border-outline-variant/30 text-slate-700 text-xs font-semibold" href="/client/artisans/${a.id}">Voir le profil</a>
<a class="px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold" href="/client/requests/new${vm.queryString({ artisan: a.id })}">Demander une prestation</a>
</div>
</article>
`) : html`
${(vm.loaded) ? html`
<p class="col-span-full text-sm text-secondary p-6 bg-surface-container-lowest rounded-xl border">Aucun artisan ne correspond à cette recherche.</p>
` : ''}
`}
</div>

${(vm.lastPage > 1) ? html`
<div class="bg-surface-container-lowest rounded-xl border border-surface-border px-4 py-3 flex items-center justify-between shadow-sm">
<div class="flex items-center justify-between w-full gap-3">
<button class="px-3 py-1.5 border border-outline-variant/30 text-xs font-semibold text-slate-700 rounded-lg disabled:opacity-50" type="button" ${(vm.page <= 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page - 1); })}">Précédent</button>
<div class="hidden sm:flex items-center gap-1">
${vm.each(vm.pages()).map((p, $index) => html`
<button class="w-8 h-8 rounded-lg text-xs font-semibold${(p === vm.page) ? ' bg-brand-500' : ''}${(p === vm.page) ? ' text-white' : ''}${(p !== vm.page) ? ' text-slate-700' : ''}" type="button" data-click="${vm.act(($event) => { vm.goPage(p); })}">${p}</button>
`)}
</div>
<span class="text-xs font-medium text-slate-600 sm:hidden">Page ${vm.page} / ${vm.lastPage}</span>
<button class="px-3 py-1.5 border border-outline-variant/30 text-xs font-semibold text-slate-700 rounded-lg disabled:opacity-50" type="button" ${(vm.page >= vm.lastPage) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page + 1); })}">Suivant</button>
</div>
</div>
` : ''}
</div>



<div class="hidden space-y-8 py-6" id="viewInitial">
<div class="text-center max-w-2xl mx-auto">
<div class="inline-flex p-3 rounded-2xl bg-brand-50 text-brand-600 mb-3 ring-8 ring-brand-50/50">
<svg class="w-8 h-8 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<h2 class="text-2xl font-extrabold text-on-surface tracking-tight">Trouvez le professionnel dont vous avez besoin</h2>
<p class="text-sm text-secondary mt-2">Sélectionnez un métier ou recherchez directement un service ci-dessus pour afficher les artisans qualifiés et disponibles à proximité.</p>
</div>

<div>
<div class="flex items-center justify-between mb-4">
<h3 class="text-sm font-bold uppercase tracking-wider text-slate-400">Catégories les plus sollicitées au Bénin</h3>
<span class="text-xs text-brand-600 font-semibold">Tous nos corps d'état vérifiés</span>
</div>
<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">

<button class="bg-surface-container-lowest hover:bg-brand-50/60 p-4 rounded-xl border border-surface-border hover:border-brand-300 text-left transition-all shadow-sm hover:shadow group">
<div class="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
<svg class="w-5 h-5 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M13 10V3L4 14h7v7l9-11h-7z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<div class="font-bold text-on-surface text-sm group-hover:text-brand-700">Électricité</div>
<div class="text-xs text-secondary mt-0.5">Tableau, câblage, solaire</div>
</button>

<button class="bg-surface-container-lowest hover:bg-brand-50/60 p-4 rounded-xl border border-surface-border hover:border-brand-300 text-left transition-all shadow-sm hover:shadow group">
<div class="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
<svg class="w-5 h-5 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<div class="font-bold text-on-surface text-sm group-hover:text-brand-700">Plomberie</div>
<div class="text-xs text-secondary mt-0.5">Fuites, sanitaires, vidange</div>
</button>

<button class="bg-surface-container-lowest hover:bg-brand-50/60 p-4 rounded-xl border border-surface-border hover:border-brand-300 text-left transition-all shadow-sm hover:shadow group">
<div class="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
<svg class="w-5 h-5 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<div class="font-bold text-on-surface text-sm group-hover:text-brand-700">Climatisation</div>
<div class="text-xs text-secondary mt-0.5">Splits, entretien, recharge</div>
</button>

<button class="bg-surface-container-lowest hover:bg-brand-50/60 p-4 rounded-xl border border-surface-border hover:border-brand-300 text-left transition-all shadow-sm hover:shadow group">
<div class="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
<svg class="w-5 h-5 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<div class="font-bold text-on-surface text-sm group-hover:text-brand-700">Menuiserie</div>
<div class="text-xs text-secondary mt-0.5">Portes, placards, mobilier</div>
</button>

<button class="bg-surface-container-lowest hover:bg-brand-50/60 p-4 rounded-xl border border-surface-border hover:border-brand-300 text-left transition-all shadow-sm hover:shadow group">
<div class="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
<svg class="w-5 h-5 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M7 21a4 4 0 01-4-4 5 5 0 015-5h4a5 5 0 015 5 4 4 0 01-4 4H7zM16 3.13a4 4 0 010 7.75" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<div class="font-bold text-on-surface text-sm group-hover:text-brand-700">Peinture</div>
<div class="text-xs text-secondary mt-0.5">Intérieure, façades, déco</div>
</button>

<button class="bg-surface-container-lowest hover:bg-brand-50/60 p-4 rounded-xl border border-surface-border hover:border-brand-300 text-left transition-all shadow-sm hover:shadow group">
<div class="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
<svg class="w-5 h-5 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<div class="font-bold text-on-surface text-sm group-hover:text-brand-700">Maçonnerie</div>
<div class="text-xs text-secondary mt-0.5">Gros œuvre, carrelage, cloisons</div>
</button>
</div>
</div>

<div class="bg-gradient-to-r from-emerald-900 to-slate-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
<div class="space-y-1 text-center md:text-left">
<div class="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
<span class="w-2 h-2 rounded-full bg-emerald-400">
</span>
                Garantie de conformité béninoise
              </div>
<h3 class="text-lg font-bold">Des artisans vérifiés, des devis sans surprise</h3>
<p class="text-xs text-slate-300 max-w-xl">Chaque professionnel répertorié sur ProcheArtisan fait l'objet d'un contrôle rigoureux de ses compétences et de ses références réelles sur le terrain.</p>
</div>
<button class="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-sm transition-all whitespace-nowrap">
              Explorer tous les artisans
            </button>
</div>
</div>



<div class="py-12${(!vm.loaded || !!vm.error || vm.artisans.length > 0) ? ' hidden' : ''}" id="viewEmpty">
<div class="bg-surface-container-lowest rounded-2xl border border-surface-border p-8 sm:p-12 text-center max-w-xl mx-auto shadow-sm">
<div class="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 ring-8 ring-amber-50/50">
<svg class="w-8 h-8 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<h2 class="text-xl font-bold text-on-surface">Aucun artisan trouvé</h2>
<p class="text-sm text-slate-600 mt-2 leading-relaxed">
              Nous n'avons trouvé aucun artisan correspondant à votre recherche.
            </p>
<p class="text-xs text-slate-400 mt-1">
              Essayez une autre zone ou élargissez vos critères (désactivez certains filtres ou diminuez la note minimale).
            </p>
<div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
<button class="w-full sm:w-auto px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-sm transition-all" type="button" data-click="${vm.act(($event) => { vm.reset(); })}">
                Réinitialiser les filtres
              </button>
<button class="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all" type="button" data-click="${vm.act(($event) => { vm.searchCotonou(); })}">
                Voir les artisans à Cotonou
              </button>
</div>
</div>
</div>



<div class="space-y-6${(vm.loaded || !!vm.error) ? ' hidden' : ''}" id="viewLoading">
<div class="flex items-center justify-between pb-1 border-b border-outline-variant/30">
<div class="h-5 w-48 bg-slate-200 rounded animate-pulse">
</div>
<div class="h-5 w-32 bg-slate-200 rounded animate-pulse">
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

<div class="bg-surface-container-lowest rounded-2xl border border-surface-border p-5 shadow-sm space-y-4 animate-pulse">
<div class="flex items-center gap-3.5">
<div class="w-14 h-14 bg-slate-200 rounded-xl">
</div>
<div class="flex-1 space-y-2">
<div class="h-4 bg-slate-200 rounded w-3/4">
</div>
<div class="h-3 bg-slate-200 rounded w-1/2">
</div>
<div class="h-3 bg-slate-200 rounded w-1/3">
</div>
</div>
</div>
<div class="h-3 bg-slate-200 rounded w-2/3">
</div>
<div class="space-y-1.5">
<div class="h-3 bg-slate-200 rounded w-full">
</div>
<div class="h-3 bg-slate-200 rounded w-4/5">
</div>
</div>
<div class="flex gap-2 pt-2 border-t border-slate-100">
<div class="h-6 bg-slate-100 rounded w-16">
</div>
<div class="h-6 bg-slate-100 rounded w-20">
</div>
</div>
<div class="flex gap-2 pt-2">
<div class="h-8 bg-slate-200 rounded flex-1">
</div>
<div class="h-8 bg-slate-100 rounded w-24">
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-2xl border border-surface-border p-5 shadow-sm space-y-4 animate-pulse">
<div class="flex items-center gap-3.5">
<div class="w-14 h-14 bg-slate-200 rounded-xl">
</div>
<div class="flex-1 space-y-2">
<div class="h-4 bg-slate-200 rounded w-3/4">
</div>
<div class="h-3 bg-slate-200 rounded w-1/2">
</div>
<div class="h-3 bg-slate-200 rounded w-1/3">
</div>
</div>
</div>
<div class="h-3 bg-slate-200 rounded w-2/3">
</div>
<div class="space-y-1.5">
<div class="h-3 bg-slate-200 rounded w-full">
</div>
<div class="h-3 bg-slate-200 rounded w-4/5">
</div>
</div>
<div class="flex gap-2 pt-2 border-t border-slate-100">
<div class="h-6 bg-slate-100 rounded w-16">
</div>
<div class="h-6 bg-slate-100 rounded w-20">
</div>
</div>
<div class="flex gap-2 pt-2">
<div class="h-8 bg-slate-200 rounded flex-1">
</div>
<div class="h-8 bg-slate-100 rounded w-24">
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-2xl border border-surface-border p-5 shadow-sm space-y-4 animate-pulse">
<div class="flex items-center gap-3.5">
<div class="w-14 h-14 bg-slate-200 rounded-xl">
</div>
<div class="flex-1 space-y-2">
<div class="h-4 bg-slate-200 rounded w-3/4">
</div>
<div class="h-3 bg-slate-200 rounded w-1/2">
</div>
<div class="h-3 bg-slate-200 rounded w-1/3">
</div>
</div>
</div>
<div class="h-3 bg-slate-200 rounded w-2/3">
</div>
<div class="space-y-1.5">
<div class="h-3 bg-slate-200 rounded w-full">
</div>
<div class="h-3 bg-slate-200 rounded w-4/5">
</div>
</div>
<div class="flex gap-2 pt-2 border-t border-slate-100">
<div class="h-6 bg-slate-100 rounded w-16">
</div>
<div class="h-6 bg-slate-100 rounded w-20">
</div>
</div>
<div class="flex gap-2 pt-2">
<div class="h-8 bg-slate-200 rounded flex-1">
</div>
<div class="h-8 bg-slate-100 rounded w-24">
</div>
</div>
</div>
</div>
</div>



<div class="py-12${(!vm.error) ? ' hidden' : ''}" id="viewError">
<div class="bg-surface-container-lowest rounded-2xl border border-rose-200 p-8 sm:p-12 text-center max-w-xl mx-auto shadow-sm">
<div class="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4 ring-8 ring-rose-50/50">
<svg class="w-8 h-8 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</div>
<h2 class="text-xl font-bold text-on-surface">Impossible de charger les résultats</h2>
<p class="text-sm text-slate-600 mt-2 leading-relaxed">
              Veuillez vérifier votre connexion et réessayer. Le serveur ProcheArtisan n'a pas pu traiter la requête.
            </p>
<div class="mt-6 flex justify-center">
<button class="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-sm transition-all" type="button" data-click="${vm.act(($event) => { vm.apply(); })}">
<svg class="w-4 h-4 stroke-current" fill="none" stroke-width="2" viewBox="0 0 24 24">
<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
<span>Réessayer</span>
</button>
</div>
</div>
</div>
</div>
</main>`;
