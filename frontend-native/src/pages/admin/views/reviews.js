// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto px-8 py-6 space-y-6">

<div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
<div>
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-600 shadow-sm">
<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
</polygon>
</svg>
</div>
<div>
<h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Modération des Avis</h1>
<p class="text-xs text-slate-500 mt-0.5">Consultez, supervisez et modérez les retours certifiés rédigés par les particuliers après prestation achevée.</p>
</div>
</div>
</div>

<div class="flex items-center gap-2.5">

<div class="hidden flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80 text-[11px] font-medium text-slate-600">
<button class="px-2.5 py-1 rounded-md bg-white text-slate-900 font-bold shadow-xs">Réel (${vm.items.length})</button>
<button class="px-2 py-1 rounded-md hover:text-slate-900 text-slate-500">Vide</button>
<button class="px-2 py-1 rounded-md hover:text-slate-900 text-slate-500">Erreur</button>
</div>

<button class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors shadow-xs" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4">
</path>
<polyline points="7 10 12 15 17 10">
</polyline>
<line x1="12" x2="12" y1="15" y2="3">
</line>
</svg>
            Exporter CSV
          </button>
</div>
</div>



<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

<div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
<div>
<span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Total des avis</span>
<div class="text-2xl font-extrabold text-slate-900 mt-1">${vm.items.length}</div>
<div class="flex items-center gap-1.5 mt-1 text-[11px] text-emerald-600 font-medium">
<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
<path d="m18 15-6-6-6 6">
</path>
</svg>
<span>+14 ce mois</span>
<span class="text-slate-400 font-normal ml-1">100% prestations réelles</span>
</div>
</div>
<div class="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z">
</path>
</svg>
</div>
</div>

<div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
<div>
<span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Note moyenne globale</span>
<div class="flex items-baseline gap-2 mt-1">
<span class="text-2xl font-extrabold text-slate-900">${vm.averageRating()}</span>
<span class="text-xs font-medium text-slate-400">/ 5.0</span>
</div>
<div class="flex items-center gap-1 mt-1 text-amber-500">
<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
</polygon>
</svg>
<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
</polygon>
</svg>
<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
</polygon>
</svg>
<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
</polygon>
</svg>
<svg class="w-3.5 h-3.5 fill-current text-amber-300" viewBox="0 0 24 24">
<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
</polygon>
</svg>
<span class="text-[11px] text-slate-500 font-semibold ml-1">94% positifs (≥4★)</span>
</div>
</div>
<div class="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
</polygon>
</svg>
</div>
</div>

<div class="bg-white rounded-xl border border-rose-200 p-5 shadow-xs flex items-center justify-between relative overflow-hidden">
<div class="absolute left-0 top-0 bottom-0 w-1 bg-rose-500">
</div>
<div>
<span class="text-xs font-semibold uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
              Avis signalés
              <span class="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping">
</span>
</span>
<div class="text-2xl font-extrabold text-rose-700 mt-1">${vm.hiddenCount()}</div>
<div class="text-[11px] text-rose-600/90 font-medium mt-1 flex items-center gap-1">
<span>Action de modération requise</span>
</div>
</div>
<div class="w-11 h-11 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z">
</path>
<line x1="4" x2="4" y1="22" y2="15">
</line>
</svg>
</div>
</div>

<div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
<div>
<span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Avis actifs en ligne</span>
<div class="text-2xl font-extrabold text-slate-900 mt-1">${vm.publishedCount()}</div>
<div class="flex items-center gap-1.5 mt-1 text-[11px] text-slate-500 font-medium">
<span class="inline-block w-2 h-2 rounded-full bg-emerald-500">
</span>
<span>${vm.publishedCount()} visibles</span>
<span class="text-slate-300">•</span>
<span class="text-slate-500">${vm.hiddenCount()} masqués</span>
</div>
</div>
<div class="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z">
</path>
<circle cx="12" cy="12" r="3">
</circle>
</svg>
</div>
</div>
</div>



<div class="bg-rose-50/70 border border-rose-200/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
<div class="flex items-start sm:items-center gap-3">
<div class="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
<circle cx="12" cy="12" r="10">
</circle>
<line x1="12" x2="12" y1="8" y2="12">
</line>
<line x1="12" x2="12.01" y1="16" y2="16">
</line>
</svg>
</div>
<div>
<h2 class="text-xs font-bold text-rose-900">${vm.hiddenCount()} avis masqués nécessitent une attention</h2>
<p class="text-[11px] text-rose-700 mt-0.5">Motifs enregistrés : propos diffamatoires, prestation contestée ou usurpation d'identité. Vous pouvez masquer ou rétablir la visibilité publique d'un avis.</p>
</div>
</div>
<div class="flex items-center gap-2 shrink-0">
<button class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs transition-colors" type="button" data-click="${vm.act(($event) => { vm.filter = 'hidden'; vm.onFilterChange(); })}">
            Filtrer les masqués (${vm.hiddenCount()})
          </button>
</div>
</div>



<div class="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs space-y-3">

<div class="flex flex-col md:flex-row gap-3">
<div class="relative flex-1">
<div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<circle cx="11" cy="11" r="8">
</circle>
<line x1="21" x2="16.65" y1="21" y2="16.65">
</line>
</svg>
</div>
<input class="w-full pl-10 pr-4 py-2 bg-slate-50/60 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" placeholder="Rechercher un client, un artisan, un service ou un mot-clé du commentaire..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}"/>
</div>

<div class="flex flex-wrap items-center gap-2">

<select class="px-3 py-2 bg-slate-50/60 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" data-value="${vm.filter ?? ''}" data-change="${vm.act(($event) => { vm.filter = vm.typed(vm.filter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Tous les statuts</option>
<option value="published">Visibles (${vm.publishedCount()})</option>
<option value="hidden">Masqués (${vm.hiddenCount()})</option>
</select>

<select class="px-3 py-2 bg-slate-50/60 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" data-value="${vm.ratingFilter ?? ''}" data-change="${vm.act(($event) => { vm.ratingFilter = vm.typed(vm.ratingFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="${''}">Toutes les notes</option>
<option value="${5}">5 étoiles</option>
<option value="${4}">4 étoiles</option>
<option value="${3}">3 étoiles</option>
<option value="${2}">2 étoiles</option>
<option value="${1}">1 étoile</option>
<option value="${'low'}">1 et 2 étoiles</option>
</select>

<select class="px-3 py-2 bg-slate-50/60 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
<option value="all">Tous les services</option>
<option value="elec">Électricité du bâtiment</option>
<option value="plomb">Plomberie sanitaire</option>
<option value="clim">Climatisation &amp; Froid</option>
<option value="menuis">Menuiserie &amp; Agencement</option>
<option value="peint">Peinture &amp; Décoration</option>
</select>

<select class="px-3 py-2 bg-slate-50/60 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
<option value="all">Toutes les dates</option>
<option value="today">Aujourd’hui</option>
<option value="7d">7 derniers jours</option>
<option value="30d">30 derniers jours</option>
<option value="custom">Période personnalisée</option>
</select>

<button class="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors" title="Réinitialiser les filtres" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8">
</path>
<path d="M21 3v5h-5">
</path>
<path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16">
</path>
<path d="M3 21v-5h5">
</path>
</svg>
</button>
</div>
</div>

<div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
<div class="flex items-center gap-2">
<span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Filtres rapides :</span>
<button class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-100 text-rose-800 border border-rose-200" type="button" data-click="${vm.act(($event) => { vm.filter = 'hidden'; vm.onFilterChange(); })}">Masqués uniquement (${vm.hiddenCount()})</button>
<button class="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-200/80 transition-colors" type="button" data-click="${vm.act(($event) => { vm.ratingFilter = 'low'; vm.onFilterChange(); })}">Avis 1 et 2 étoiles</button>
<button class="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-200/80 transition-colors" type="button" data-click="${vm.act(($event) => { vm.filter = 'published'; vm.onFilterChange(); })}">Visibles (${vm.publishedCount()})</button>
</div>

<div class="flex items-center gap-1.5 text-slate-500">
<span>Trier par :</span>
<select class="bg-transparent font-bold text-slate-800 border-none p-0 focus:ring-0 cursor-pointer" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="recent">Plus récents (publication)</option>
<option value="oldest">Plus anciens</option>
<option value="rating_asc">Note : Moins bonne en premier</option>
<option value="rating_desc">Note : Meilleure en premier</option>
</select>
</div>
</div>
</div>



<div class="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">

<div class="px-6 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/40">
<div class="flex items-center gap-2">
<span class="text-xs font-bold text-slate-800 uppercase tracking-wide">Liste des avis modérés</span>
<span class="px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 text-[11px] font-bold">${vm.items.length} au total</span>
</div>
<div class="text-[11px] text-slate-400">
            Affichage des résultats ${vm.pager.from(vm.visible.length)} à ${vm.pager.to(vm.visible.length)} sur ${vm.visible.length}
          </div>
</div>

<div class="overflow-x-auto">
<table class="w-full text-left border-collapse text-xs">
<thead>
<tr class="bg-slate-50/75 border-b border-slate-200/70 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
<th class="py-3 px-4 w-12 text-center">Réf.</th>
<th class="py-3 px-4">Client (Auteur)</th>
<th class="py-3 px-4">Artisan concerné</th>
<th class="py-3 px-4">Service &amp; Prestation</th>
<th class="py-3 px-4 w-32">Note</th>
<th class="py-3 px-4">Commentaire certifié</th>
<th class="py-3 px-4 w-28">Date</th>
<th class="py-3 px-4 w-28">Statut</th>
<th class="py-3 px-4 w-24 text-right">Actions</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-100">
${(vm.error) ? html`
<tr><td class="py-3.5 px-4 text-rose-700" colspan="8">${vm.error}</td></tr>
` : ''}
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((r, $index) => html`
<tr class="hover:bg-slate-50/70 transition-colors${(r.moderation_status === 'hidden') ? ' bg-rose-50' : ''}">
<td class="py-3.5 px-4 font-mono text-[11px] font-semibold text-slate-500 text-center">#AV-${r.id}</td>
<td class="py-3.5 px-4">
<div class="flex items-center gap-2.5">
<div class="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center shrink-0 text-xs ring-1 ring-slate-300">
${(r.author_name || 'C').charAt(0)}
</div>
<div>
<span class="font-bold text-slate-900 block">${r.author_name || 'Client'}</span>
</div>
</div>
</td>
<td class="py-3.5 px-4">
<div>
<span class="font-bold text-slate-900 block">${r.service_request?.artisan_profile?.display_name || 'Artisan'}</span>
</div>
</td>
<td class="py-3.5 px-4">
<div>
<span class="font-medium text-slate-800 block">${r.service_request?.title || '—'}</span>
${((sr) => (sr ? html`
<a class="text-[10px] font-mono text-primary-600 hover:underline" href="/admin/requests/${sr.id}">Demande #${sr.id}</a>
` : ''))(r.service_request)}
</div>
</td>
<td class="py-3.5 px-4">
<span class="font-extrabold text-slate-900">${r.rating} / 5</span>
</td>
<td class="py-3.5 px-4 max-w-xs">
<p class="text-slate-700 truncate">${r.comment || '—'}</p>
</td>
<td class="py-3.5 px-4">
<span class="text-xs font-semibold">${vm.label(r.moderation_status)}</span>
<div class="text-[10px] text-slate-400">${vm.date(r.created_at, 'dd MMM yyyy')}</div>
</td>
<td class="py-3.5 px-4 text-right">
<div class="inline-flex gap-1">
${(r.moderation_status !== 'hidden') ? html`
<button class="px-2 py-1 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded" type="button" data-click="${vm.act(($event) => { vm.hide(r); })}">Masquer</button>
` : html`
<button class="px-2 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded" type="button" data-click="${vm.act(($event) => { vm.publish(r); })}">Publier</button>
`}
</div>
</td>
</tr>
`) : html`
<tr><td class="py-8 px-4 text-center text-slate-500" colspan="8">Aucun avis.</td></tr>
`}
</tbody>
</table>
</div>



<div class="px-6 py-4 border-t border-slate-200/80 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs">
<div class="flex items-center gap-4 text-slate-500">
<span>Affichage de <strong>${vm.pager.from(vm.visible.length)}</strong> à <strong>${vm.pager.to(vm.visible.length)}</strong> sur <strong>${vm.visible.length}</strong> avis</span>
<div class="flex items-center gap-1.5">
<span>Lignes :</span>
<select class="bg-white border border-slate-200 rounded px-2 py-1 text-xs font-semibold text-slate-700 focus:outline-none focus:border-primary-500" data-value="${vm.pager.perPage ?? ''}" data-change="${vm.act(($event) => { vm.pager.setPerPage($event.target.value); })}">
<option value="${10}">10</option>
<option value="${20}">20</option>
<option value="${50}">50</option>
<option value="${100}">100</option>
</select>
</div>
</div>
<div class="flex items-center gap-1">
<button class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-400 hover:bg-slate-50 text-xs font-semibold disabled:opacity-50" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">Précédent</button>
${vm.each(vm.pager.pages(vm.visible.length)).map((n, $index) => html`
<button class="w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center${(vm.pager.page === n) ? ' bg-primary-500' : ''}${(vm.pager.page === n) ? ' text-white' : ''}${(vm.pager.page !== n) ? ' border' : ''}${(vm.pager.page !== n) ? ' border-slate-200' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
`)}
<button class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.visible.length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.visible.length); })}">Suivant</button>
</div>
</div>
</div>



<div class="grid grid-cols-1 lg:grid-cols-3 gap-5">

<div class="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs">
<div class="flex items-center gap-2.5 mb-3">
<div class="w-7 h-7 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z">
</path>
</svg>
</div>
<h2 class="text-xs font-bold text-slate-900 uppercase tracking-wide">Charte de modération &amp; Rôle administratif</h2>
</div>
<p class="text-xs text-slate-600 leading-relaxed">
            Sur ProcheArtisan, chaque avis est <strong>strictement lié à une prestation terminée</strong> (vérification de la clé étrangère <code class="bg-slate-100 px-1 py-0.5 rounded text-[11px] font-mono text-slate-800">service_request_id</code> dans la table <code class="bg-slate-100 px-1 py-0.5 rounded text-[11px] font-mono text-slate-800">reviews</code>). 
            L'administrateur <strong>ne peut en aucun cas réécrire</strong> ou modifier le texte ni la note attribuée par le client. Son rôle se limite à <strong>masquer</strong> un avis en cas d'infraction avérée (insultes, coordonnées privées, diffamation) ou à le <strong>maintenir en ligne</strong> si la critique est constructive et véridique.
          </p>
<div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
<span class="flex items-center gap-1.5">
<span class="w-2 h-2 rounded-full bg-emerald-500">
</span>
              Aucune suppression définitive sans audit log
            </span>
<span class="flex items-center gap-1.5">
<span class="w-2 h-2 rounded-full bg-primary-500">
</span>
              Conformité APDP Bénin (Loi n°2017-20)
            </span>
<span class="flex items-center gap-1.5">
<span class="w-2 h-2 rounded-full bg-blue-500">
</span>
              Double authentification RBAC
            </span>
</div>
</div>

<div class="bg-slate-50/80 rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-2">
<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Aperçu modale d'action</span>
<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">Sécurisé</span>
</div>
<h3 class="text-xs font-bold text-slate-900">Masquer un avis public ?</h3>
<p class="text-[11px] text-slate-500 mt-1 leading-normal">
              L'avis #AV-892 ne sera plus affiché sur le profil public de l'artisan. Cette action est réversible et sera consignée dans l'historique d'audit administrateur.
            </p>
<div class="mt-3">
<label class="block text-[10px] font-bold text-slate-600 uppercase mb-1">Motif de modération :</label>
<select class="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-700">
<option>Propos injurieux ou diffamatoires</option>
<option>Divulgation de coordonnées personnelles</option>
<option>Conflit de prestation en arbitrage</option>
<option>Autre motif administratif légal</option>
</select>
</div>
</div>
<div class="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-end gap-2">
<button class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 text-xs font-semibold transition-colors" type="button">
              Annuler
            </button>
<button class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-xs" type="button">
              Confirmer le masquage
            </button>
</div>
</div>
</div>
</main>`;
