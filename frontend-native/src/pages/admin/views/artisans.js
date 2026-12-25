// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">

<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div>
<div class="flex items-center gap-2 text-sm text-slate-500 mb-1">
<a class="hover:text-dark-900" href="/admin/dashboard">Espace Administrateur</a>
<i class="fa-solid fa-chevron-right text-[10px] text-slate-400">
</i>
<span class="font-medium text-dark-900">Artisans</span>
</div>
<h2 class="text-2xl font-extrabold text-dark-900 tracking-tight">Artisans</h2>
<p class="text-sm text-slate-500 mt-0.5">Gérez, inspectez et supervisez les professionnels inscrits sur ProcheArtisan.</p>
</div>

<div class="flex items-center gap-2.5 shrink-0">
<button class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 shadow-sm transition-colors" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">
<i class="fa-solid fa-arrows-rotate text-slate-400">
</i>
<span>Actualiser (API)</span>
</button>
<button class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 shadow-sm transition-colors" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<i class="fa-solid fa-file-arrow-down text-slate-400">
</i>
<span>Exporter CSV</span>
</button>
</div>
</div>

<section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
<div class="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:border-brand-500/60 hover:shadow-sm cursor-pointer transition-all group" data-click="${vm.act(($event) => { vm.clearStatus(); })}">
<div class="flex items-center justify-between mb-3">
<span class="text-xs font-bold uppercase tracking-wider text-slate-500">Total Artisans</span>
<div class="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
<i class="fa-solid fa-user-gear text-sm">
</i>
</div>
</div>
<div class="flex items-baseline gap-2 mb-1">
<span class="text-2xl sm:text-3xl font-extrabold text-dark-900 tracking-tight">${vm.stats?.artisans_total ?? vm.items.length}</span>
${(vm.stats?.artisans_created_this_month) ? html`
<span class="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
<i class="fa-solid fa-arrow-trend-up text-[10px]"></i> +${vm.stats?.artisans_created_this_month} ce mois
</span>
` : ''}
</div>
<div class="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
<span>Base complète inscrite</span>
<span class="text-brand-600 font-semibold group-hover:underline flex items-center gap-1">Tous <i class="fa-solid fa-chevron-right text-[10px]"></i></span>
</div>
</div>
<div class="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:border-emerald-500/60 hover:shadow-sm cursor-pointer transition-all group" data-click="${vm.act(($event) => { vm.filterVerified(); })}">
<div class="flex items-center justify-between mb-3">
<span class="text-xs font-bold uppercase tracking-wider text-slate-500">Vérifiés &amp; Actifs</span>
<div class="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
<i class="fa-solid fa-circle-check text-sm">
</i>
</div>
</div>
<div class="flex items-baseline gap-2 mb-1">
<span class="text-2xl sm:text-3xl font-extrabold text-emerald-700 tracking-tight">${vm.stats?.artisans_verified || 0}</span>
<span class="text-xs font-semibold text-slate-500">${vm.verifiedShare()}% du réseau</span>
</div>
<div class="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
<span>CIP · Photo complète</span>
<span class="text-emerald-700 font-semibold group-hover:underline flex items-center gap-1">${vm.stats?.artisans_with_cip || 0} CIP · ${vm.stats?.artisans_with_full_photo || 0} photos</span>
</div>
</div>

<div class="bg-white p-5 rounded-xl border border-amber-300 bg-amber-50/20 shadow-xs hover:border-amber-500 hover:shadow-sm cursor-pointer transition-all group" href="/admin/artisans/pending">
<div class="flex items-center justify-between mb-3">
<span class="text-xs font-bold uppercase tracking-wider text-amber-800">En attente d'agrément</span>
<div class="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
<i class="fa-solid fa-hourglass-half text-sm">
</i>
</div>
</div>
<div class="flex items-baseline gap-2 mb-1">
<span class="text-2xl sm:text-3xl font-extrabold text-amber-700 tracking-tight">${vm.stats?.artisans_pending || 0}</span>
<span class="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-200">
<i class="fa-solid fa-triangle-exclamation text-[10px]">
</i> À traiter
            </span>
</div>
<div class="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-amber-100">
<span>Pièces déposées récentes</span>
<span class="text-amber-800 font-semibold group-hover:underline flex items-center gap-1">Examiner <i class="fa-solid fa-chevron-right text-[10px]">
</i>
</span>
</div>
</div>

<div class="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:border-rose-500/60 hover:shadow-sm cursor-pointer transition-all group" href="/admin/artisans/suspended">
<div class="flex items-center justify-between mb-3">
<span class="text-xs font-bold uppercase tracking-wider text-slate-500">Suspendus</span>
<div class="w-9 h-9 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center">
<i class="fa-solid fa-ban text-sm">
</i>
</div>
</div>
<div class="flex items-baseline gap-2 mb-1">
<span class="text-2xl sm:text-3xl font-extrabold text-rose-700 tracking-tight">${vm.stats?.artisans_suspended || 0}</span>
<span class="text-xs font-semibold text-slate-500">Infractions / Retards</span>
</div>
<div class="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
<span>Accès désactivé</span>
<span class="text-rose-700 font-semibold group-hover:underline flex items-center gap-1">Consulter <i class="fa-solid fa-chevron-right text-[10px]">
</i>
</span>
</div>
</div>
</section>

<section class="bg-white rounded-xl border border-slate-200 shadow-xs p-4 sm:p-5 space-y-4">

<div class="flex flex-col lg:flex-row lg:items-center gap-3">
<div class="relative flex-1">
<div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
<i class="fa-solid fa-magnifying-glass text-sm">
</i>
</div>
<input class="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-dark-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 focus:bg-white transition-all" placeholder="Rechercher par nom, prénom, e-mail, téléphone (+229), profession, ville..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}"/>
<div class="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 font-mono">
              debounce 350ms
            </div>
</div>

<div class="flex items-center justify-between lg:justify-end gap-2.5 shrink-0">
<div class="text-xs text-slate-500">
<span class="font-bold text-dark-900">${vm.filtered().length}</span> artisans répertoriés
            </div>
<button class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-dark-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<i class="fa-solid fa-rotate-left text-xs">
</i>
<span>Réinitialiser les filtres</span>
</button>
</div>
</div>

<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-100">

<div>
<label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Statut</label>
<select class="w-full py-2 px-2.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-dark-800 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500" data-value="${vm.statusFilter ?? ''}" data-change="${vm.act(($event) => { vm.statusFilter = vm.typed(vm.statusFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Tous les statuts</option>
<option value="verified">Vérifiés (${vm.stats?.artisans_verified || 0})</option>
<option value="pending">En attente (${vm.stats?.artisans_pending || 0})</option>
<option value="suspended">Suspendus (${vm.stats?.artisans_suspended || 0})</option>
<option value="rejected">Refusés</option>
</select>
</div>

<div>
<label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Vérification CIP / photo</label>
<select class="w-full py-2 px-2.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-dark-800 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500" data-value="${vm.ifuFilter ?? ''}" data-change="${vm.act(($event) => { vm.ifuFilter = vm.typed(vm.ifuFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes vérifications</option>
<option value="verified">Vérifiés (agréés)</option>
<option value="unverified">Non vérifiés</option>
</select>
</div>

<div>
<label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Catégorie</label>
<select class="w-full py-2 px-2.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-dark-800 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500" data-value="${vm.categoryFilter ?? ''}" data-change="${vm.act(($event) => { vm.categoryFilter = vm.typed(vm.categoryFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les catégories</option>
${vm.each(vm.categoryOptions()).map((name, $index) => html`
<option value="${name}">${name}</option>
`)}
</select>
</div>

<div>
<label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Zone principale</label>
<select class="w-full py-2 px-2.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-dark-800 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500" data-value="${vm.cityFilter ?? ''}" data-change="${vm.act(($event) => { vm.cityFilter = vm.typed(vm.cityFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les zones</option>
${vm.each(vm.cityOptions()).map((name, $index) => html`
<option value="${name}">${name}</option>
`)}
</select>
</div>

<div class="col-span-2 sm:col-span-1">
<label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Trier par</label>
<select class="w-full py-2 px-2.5 text-xs font-medium bg-white border border-slate-300 rounded-lg text-dark-800 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="recent">Plus récents</option>
<option value="oldest">Plus anciens</option>
<option value="name_asc">Nom (A — Z)</option>
<option value="name_desc">Nom (Z — A)</option>
<option value="rating">Meilleure note</option>
</select>
</div>
</div>
</section>

${(vm.selected.size > 0) ? html`
<div class="bg-brand-50 border border-brand-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
<div class="flex items-center gap-3">
<span class="w-2.5 h-2.5 rounded-full bg-brand-600">
</span>
<span class="font-bold text-brand-900">${vm.selected.size} artisan(s) sélectionné(s)</span>
</div>
<div class="flex items-center gap-2">
<button class="px-3 py-1.5 font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors shadow-2xs" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<i class="fa-solid fa-file-export mr-1.5 text-slate-400">
</i> Exporter la sélection
          </button>
<button class="px-3 py-1.5 font-semibold text-rose-700 bg-white border border-rose-200 rounded-lg hover:bg-rose-50 transition-colors shadow-2xs" type="button" data-click="${vm.act(($event) => { vm.suspendSelected(); })}">
<i class="fa-solid fa-ban mr-1.5 text-rose-500">
</i> Suspendre la sélection
          </button>
<button class="text-slate-500 hover:text-dark-900 px-2 font-medium" type="button" data-click="${vm.act(($event) => { vm.clearSelection(); })}">
            Annuler
          </button>
</div>
</div>
` : ''}

<div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden hidden md:block">
<div class="overflow-x-auto">
<table class="w-full text-left text-xs border-collapse">

<thead>
<tr class="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
<th class="py-3.5 pl-4 pr-2 w-10" scope="col">
<input class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-300" type="checkbox" ${(vm.allOnPageSelected()) ? html`checked` : ''} data-change="${vm.act(($event) => { vm.toggleAll($event.target.checked); })}"/>
</th>
<th class="py-3.5 px-3" scope="col">Artisan</th>
<th class="py-3.5 px-3" scope="col">Profession &amp; Catégorie</th>
<th class="py-3.5 px-3" scope="col">Zone principale</th>
<th class="py-3.5 px-3" scope="col">Note</th>
<th class="py-3.5 px-3" scope="col">Statut</th>
<th class="py-3.5 px-3" scope="col">Vérification</th>
<th class="py-3.5 px-3" scope="col">Inscription</th>
<th class="py-3.5 pr-4 pl-3 text-right" scope="col">Actions</th>
</tr>
</thead>

<tbody class="divide-y divide-slate-100 text-dark-800 font-medium">
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((a, $index) => html`
<tr class="hover:bg-slate-50/80 transition-colors${(a.verification_status === 'pending') ? ' bg-amber-50' : ''}">
<td class="py-3 pl-4 pr-2">
<input class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-300" type="checkbox" ${(vm.isSelected(a.id)) ? html`checked` : ''} data-change="${vm.act(($event) => { vm.toggle(a.id, $event.target.checked); })}"/>
</td>
<td class="py-3 px-3">
<div class="flex items-center gap-3">
<div class="relative shrink-0">
${(a.photo_url) ? html`
<img class="w-9 h-9 rounded-full object-cover ring-1 ring-slate-200" alt="${a.display_name}" src="${vm.url(a.photo_url)}"/>
` : html`
<div class="w-9 h-9 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center font-bold text-xs ring-1 ring-slate-200">${vm.initialsOf(a)}</div>
`}
<span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white${(vm.isOnline(a)) ? ' bg-emerald-500' : ''}${(!vm.isOnline(a)) ? ' bg-slate-300' : ''}" title="${vm.presenceLabel(a)}"></span>
</div>
<div>
<div class="font-bold text-dark-900 flex items-center gap-1.5">
<a class="hover:text-brand-600 transition-colors" href="/admin/artisans/${a.id}">${a.display_name}</a>
<span class="text-[10px] font-mono text-slate-400">#ART-${a.id}</span>
</div>
<div class="text-slate-500 text-[11px] font-normal">${a.user?.email}</div>
<div class="text-slate-400 text-[10px] font-mono">${a.contact_phone || a.user?.phone || '—'}</div>
<div class="text-[10px] mt-0.5${(vm.isOnline(a)) ? ' text-emerald-600' : ''}${(!vm.isOnline(a)) ? ' text-slate-400' : ''}">${vm.presenceLabel(a)}</div>
<div class="flex items-center gap-1.5 mt-1">
<button class="px-1.5 py-0.5 rounded text-[10px] font-semibold border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40" type="button" ${(!a.photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(a.photo_url, 'Photo complète — ' + a.display_name); })}">Photo</button>
<button class="px-1.5 py-0.5 rounded text-[10px] font-semibold border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40" type="button" ${(!a.cip_photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(a.cip_photo_url, 'Carte CIP — ' + a.display_name); })}">CIP</button>
</div>
</div>
</div>
</td>
<td class="py-3 px-3">
<div class="font-bold text-dark-900">${a.category?.name || '—'}</div>
<div class="text-[11px] text-slate-500">${a.display_name}</div>
</td>
<td class="py-3 px-3">
<div class="font-semibold text-dark-900">${vm.city(a)}</div>
</td>
<td class="py-3 px-3">
${(a.reviews_count) ? html`
<span class="text-amber-600 font-semibold">${a.rating_average} · ${a.reviews_count} avis</span>
` : html`
<span class="text-slate-400 italic text-[11px]">Aucun avis</span>
`}
</td>
<td class="py-3 px-3">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border${(a.verification_status === 'pending') ? ' bg-amber-100' : ''}${(a.verification_status === 'pending') ? ' text-amber-800' : ''}${(a.verification_status === 'pending') ? ' border-amber-200' : ''}${(a.verification_status === 'verified') ? ' bg-emerald-100' : ''}${(a.verification_status === 'verified') ? ' text-emerald-800' : ''}${(a.verification_status === 'verified') ? ' border-emerald-200' : ''}${(a.verification_status === 'suspended' || a.verification_status === 'rejected') ? ' bg-rose-50' : ''}${(a.verification_status === 'suspended' || a.verification_status === 'rejected') ? ' text-rose-800' : ''}${(a.verification_status === 'suspended' || a.verification_status === 'rejected') ? ' border-rose-200' : ''}">
<span class="w-1.5 h-1.5 rounded-full${(a.verification_status === 'pending') ? ' bg-amber-600' : ''}${(a.verification_status === 'verified') ? ' bg-emerald-600' : ''}${(a.verification_status !== 'pending' && a.verification_status !== 'verified') ? ' bg-rose-600' : ''}"></span>
${vm.label(a.verification_status)}
</span>
</td>
<td class="py-3 px-3">
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-50 text-slate-700 border border-slate-200">
<i class="fa-solid fa-file-shield"></i>
${a.completeness.is_ready_for_validation ? 'Dossier complet' : 'Dossier incomplet'}
</span>
</td>
<td class="py-3 px-3 text-slate-500">
<div>${vm.date(a.created_at, 'dd MMM yyyy')}</div>
</td>
<td class="py-3 pr-4 pl-3 text-right">
<div class="inline-flex items-center gap-1">
<a class="p-1.5 text-slate-400 hover:text-dark-900 hover:bg-slate-100 rounded transition-colors" href="/admin/artisans/${a.id}" title="Dossier complet">
<i class="fa-solid fa-eye"></i>
</a>
</div>
</td>
</tr>
`) : html`
<tr>
<td class="py-8 px-4 text-center text-slate-500" colspan="9">Aucun artisan.</td>
</tr>
`}
</tbody>
</table>
</div>

<div class="px-4 py-3 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
<div class="flex items-center gap-4">
<span>Affichage de <strong class="text-dark-900 font-bold">${vm.pager.from(vm.filtered().length)} à ${vm.pager.to(vm.filtered().length)}</strong> sur <strong class="text-dark-900 font-bold">${vm.filtered().length}</strong> artisans</span>
<div class="flex items-center gap-1.5">
<span>Lignes par page :</span>
<select class="py-1 px-2 border border-slate-300 rounded text-xs font-semibold text-dark-900 bg-white focus:outline-none focus:ring-1 focus:ring-brand-500" data-value="${vm.pager.perPage ?? ''}" data-change="${vm.act(($event) => { vm.pager.setPerPage($event.target.value); })}">
<option value="${10}">10</option>
<option value="${20}">20</option>
<option value="${50}">50</option>
</select>
</div>
</div>
<div class="flex items-center gap-1">
<button class="px-2.5 py-1 rounded border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:opacity-40" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">
<i class="fa-solid fa-chevron-left text-[10px]"></i>
</button>
${vm.each(vm.pager.pages(vm.filtered().length)).map((n, $index) => html`
<button class="px-3 py-1 rounded font-bold${(vm.pager.page === n) ? ' bg-brand-500' : ''}${(vm.pager.page === n) ? ' text-white' : ''}${(vm.pager.page !== n) ? ' border' : ''}${(vm.pager.page !== n) ? ' border-slate-200' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
`)}
<button class="px-2.5 py-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-50" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.filtered().length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.filtered().length); })}">
<i class="fa-solid fa-chevron-right text-[10px]"></i>
</button>
</div>
</div>
</div>

<div class="space-y-3.5 md:hidden">
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((a, $index) => html`
<div class="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3${(a.verification_status === 'pending') ? ' border-amber-300' : ''}">
<div class="flex items-start justify-between">
<div class="flex items-center gap-3">
<div class="w-11 h-11 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center font-bold text-xs ring-1 ring-slate-200">${vm.initialsOf(a)}</div>
<div>
<div class="font-bold text-dark-900 text-sm">${a.display_name}</div>
<div class="text-xs text-brand-700 font-semibold">${a.category?.name || '—'}</div>
<div class="text-[11px] text-slate-500">${vm.city(a)}</div>
</div>
</div>
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
${vm.label(a.verification_status)}
</span>
</div>
<div class="flex items-center justify-between text-xs pt-2 border-t border-slate-100 text-slate-600">
<span>${a.user?.email}</span>
<span class="flex items-center gap-1 text-amber-500 font-bold">${a.rating_average} (${a.reviews_count})</span>
</div>
<div class="flex items-center gap-2 pt-1">
<button class="flex-1 py-2 text-xs font-bold text-slate-700 bg-slate-100 rounded-lg disabled:opacity-40" type="button" ${(!a.photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(a.photo_url, 'Photo complète — ' + a.display_name); })}">Photo</button>
<button class="flex-1 py-2 text-xs font-bold text-slate-700 bg-slate-100 rounded-lg disabled:opacity-40" type="button" ${(!a.cip_photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(a.cip_photo_url, 'Carte CIP — ' + a.display_name); })}">CIP</button>
<a class="flex-1 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg text-center transition-colors" href="/admin/artisans/${a.id}">Dossier</a>
${(a.verification_status === 'pending') ? html`
<button class="px-3 py-2 text-xs font-semibold text-white bg-brand-600 rounded-lg" type="button" data-click="${vm.act(($event) => { vm.verify(a); })}">Valider</button>
` : ''}
</div>
</div>
`) : html`
<p class="text-center text-slate-500 text-sm py-6">Aucun artisan.</p>
`}
</div>
${(vm.previewUrl) ? html`
<div class="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4" data-click="${vm.act(($event) => { vm.closePreview(); })}">
<div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden" data-click="${vm.act(($event) => { $event.stopPropagation(); })}">
<div class="flex items-center justify-between px-4 py-3 border-b border-slate-200">
<h3 class="text-sm font-bold text-dark-900">${vm.previewTitle}</h3>
<button class="p-1.5 rounded hover:bg-slate-100 text-slate-500" type="button" data-click="${vm.act(($event) => { vm.closePreview(); })}">
<i class="fa-solid fa-xmark"></i>
</button>
</div>
<img class="w-full max-h-[75vh] object-contain bg-slate-50" src="${vm.url(vm.previewUrl)}" alt="${vm.previewTitle}"/>
</div>
</div>
` : ''}
</main>`;
