// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 bg-background px-xl py-lg w-full">
<div class="flex flex-col w-full gap-xl max-w-7xl mx-auto pb-2xl">

<header class="flex flex-col md:flex-row md:items-center justify-between gap-md">
<div class="flex flex-col gap-xxs">
<div class="flex items-center gap-sm">
<h1 class="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Mes demandes</h1>
<span class="inline-flex items-center px-xs py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold">
          ${vm.all.length} au total
        </span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant max-w-2xl">
        Consultez et gérez les demandes de prestations reçues de vos clients.
      </p>
</div>
<div class="flex items-center gap-sm">
<a class="inline-flex items-center justify-center gap-xs px-lg py-xs h-11 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-high text-on-surface font-label-md text-label-md font-semibold shadow-xs transition-colors" href="/artisan/profile">
<span>Voir mon profil</span>
<span class="material-symbols-outlined text-[18px]">open_in_new</span>
</a>
</div>
</header>

<section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">

<div class="flex flex-col justify-between p-lg rounded-xl bg-surface-container-lowest shadow-sm">
<div class="flex items-start justify-between">
<div>
<span class="font-caption text-caption uppercase font-semibold text-amber-700 tracking-wider">En attente</span>
<div class="font-headline-md text-headline-md font-bold text-on-surface mt-xxs">${vm.count("pending")}</div>
</div>
<div class="w-12 h-12 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[26px]">pending_actions</span>
</div>
</div>
<div class="mt-md flex items-center gap-1.5 font-caption text-caption text-amber-800 font-medium">
<span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse">
</span>
<span>À traiter rapidement</span>
</div>
</div>

<div class="flex flex-col justify-between p-lg rounded-xl bg-surface-container-lowest shadow-sm">
<div class="flex items-start justify-between">
<div>
<span class="font-caption text-caption uppercase font-semibold text-primary tracking-wider">Acceptées</span>
<div class="font-headline-md text-headline-md font-bold text-on-surface mt-xxs">${vm.count("accepted")}</div>
</div>
<div class="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed shrink-0">
<span class="material-symbols-outlined text-[26px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
</div>
<div class="mt-md flex items-center gap-1.5 font-caption text-caption text-primary font-medium">
<span class="w-2 h-2 rounded-full bg-primary">
</span>
<span>Contact client ouvert</span>
</div>
</div>

<div class="flex flex-col justify-between p-lg rounded-xl bg-surface-container-lowest shadow-sm">
<div class="flex items-start justify-between">
<div>
<span class="font-caption text-caption uppercase font-semibold text-tertiary tracking-wider">Terminées</span>
<div class="font-headline-md text-headline-md font-bold text-on-surface mt-xxs">${vm.count("completed")}</div>
</div>
<div class="w-12 h-12 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant shrink-0">
<span class="material-symbols-outlined text-[26px]">verified_user</span>
</div>
</div>
<div class="mt-md flex items-center gap-1.5 font-caption text-caption text-tertiary font-medium">
<span class="w-2 h-2 rounded-full bg-tertiary">
</span>
<span>Avis clients consultables</span>
</div>
</div>

<div class="flex flex-col justify-between p-lg rounded-xl bg-surface-container-lowest shadow-sm">
<div class="flex items-start justify-between">
<div>
<span class="font-caption text-caption uppercase font-semibold text-outline tracking-wider">Refusées</span>
<div class="font-headline-md text-headline-md font-bold text-on-surface mt-xxs">${vm.count("rejected")}</div>
</div>
<div class="w-12 h-12 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[26px]">cancel</span>
</div>
</div>
<div class="mt-md flex items-center gap-1.5 font-caption text-caption text-outline font-medium">
<span class="w-2 h-2 rounded-full bg-outline">
</span>
<span>Historique conservé</span>
</div>
</div>
</section>

<aside class="flex items-start sm:items-center gap-md p-md rounded-xl bg-surface-container-low text-on-surface shadow-sm">
<div class="w-9 h-9 rounded-lg bg-tertiary-container/15 text-tertiary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]">info</span>
</div>
<div class="font-body-md text-body-md text-on-surface">
<span class="font-semibold text-on-surface">Rappel transparence :</span> ProcheArtisan ne gère pas le paiement des prestations. Le règlement s'effectue directement entre vous et le client selon vos modalités habituelles.
      </div>
</aside>

<section class="flex flex-col gap-md p-md rounded-xl bg-surface-container-lowest shadow-sm">

<div class="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-md">
<div class="relative flex-1 min-w-[260px]">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-outline pointer-events-none">search</span>
<input class="w-full h-11 pl-10 pr-4 rounded-lg bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 focus:outline-none transition-shadow" id="search-requests" name="request_q" placeholder="Rechercher par client, service ou ville..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}"/>
</div>

<div class="flex items-center gap-1 p-1 rounded-lg bg-surface-container-low text-label-sm font-label-sm overflow-x-auto">
<button class=" ${vm.tabClass('')}" type="button" data-click="${vm.act(($event) => { vm.setFilter(''); })}">Tous (${vm.all.length})</button>
<button class=" ${vm.tabClass('pending')}" type="button" data-click="${vm.act(($event) => { vm.setFilter('pending'); })}"><span class="w-2 h-2 rounded-full bg-amber-500"></span> En attente (${vm.count('pending')})</button>
<button class=" ${vm.tabClass('accepted')}" type="button" data-click="${vm.act(($event) => { vm.setFilter('accepted'); })}">Acceptées (${vm.count('accepted')})</button>
<button class=" ${vm.tabClass('completed')}" type="button" data-click="${vm.act(($event) => { vm.setFilter('completed'); })}">Terminées (${vm.count('completed')})</button>
<button class=" ${vm.tabClass('rejected')}" type="button" data-click="${vm.act(($event) => { vm.setFilter('rejected'); })}">Refusées (${vm.count('rejected')})</button>
<button class=" ${vm.tabClass('cancelled')}" type="button" data-click="${vm.act(($event) => { vm.setFilter('cancelled'); })}">Annulées (${vm.count('cancelled')})</button>
</div>
</div>

<div class="flex flex-wrap items-center gap-sm pt-xs border-t border-surface-container">

<div class="relative">
<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer" name="serviceId" data-value="${vm.serviceId ?? ''}" data-change="${vm.act(($event) => { vm.serviceId = vm.typed(vm.serviceId, $event.target.value); vm.onFilterChange(); })}">
<option value="${null}">Toutes les prestations</option>
${vm.each(vm.serviceOptions()).map((s, $index) => html` <option value="${s.id}">${s.name}</option> `)}
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none">expand_more</span>
</div>

<div class="relative">
<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer" name="period" data-value="${vm.period ?? ''}" data-change="${vm.act(($event) => { vm.period = vm.typed(vm.period, $event.target.value); vm.onFilterChange(); })}">
<option value="tous">Toutes les dates</option>
<option value="ce-mois">Ce mois-ci</option>
<option value="30j">30 derniers jours</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none">calendar_month</span>
</div>

<div class="relative">
<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm cursor-pointer" name="sort" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="recent">Plus récent</option>
<option value="oldest">Plus ancien</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none">swap_vert</span>
</div>

<button class="ml-auto text-label-sm font-label-sm font-semibold text-outline hover:text-on-surface transition-colors flex items-center gap-1 py-1.5 px-sm rounded-lg hover:bg-surface-container-high cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<span class="material-symbols-outlined text-[16px]">restart_alt</span>
<span>Réinitialiser les filtres</span>
</button>
</div>
</section>

<section class="hidden lg:block bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low border-b border-surface-container font-label-sm text-label-sm uppercase tracking-wider text-outline">
<th class="py-3.5 px-5">Client</th>
<th class="py-3.5 px-4">Service demandé</th>
<th class="py-3.5 px-4">Date demande</th>
<th class="py-3.5 px-4">Date souhaitée</th>
<th class="py-3.5 px-4">Localisation</th>
<th class="py-3.5 px-4">Statut</th>
<th class="py-3.5 px-5 text-right">Actions</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container text-body-md font-body-md">
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((r, $index) => html`
<tr class="hover:bg-surface-container-low/60 transition-colors">
<td class="py-4 px-5">
<div class="flex items-center gap-3">
<div class="w-9 h-9 rounded-full bg-primary-fixed text-on-primary-fixed font-bold text-xs flex items-center justify-center shrink-0">${vm.initialsOf(r.client_name_snapshot)}</div>
<div>
<div class="font-semibold text-on-surface">${r.client_name_snapshot || 'Client'}</div>
<span class="font-caption text-caption text-outline">${r.status === 'pending' ? 'Contact masqué' : (r.client_phone_snapshot || 'Contact ouvert')}</span>
</div>
</div>
</td>
<td class="py-4 px-4 font-medium text-on-surface">
<div class="flex flex-col">
<span>${r.title}</span>
<span class="font-caption text-caption text-outline">${r.service?.name}</span>
</div>
</td>
<td class="py-4 px-4 text-on-surface-variant whitespace-nowrap">${vm.date(r.created_at, 'd MMM y')}</td>
<td class="py-4 px-4 whitespace-nowrap">${r.preferred_date ? vm.date(r.preferred_date, 'd MMM y') : 'Dès que possible'}</td>
<td class="py-4 px-4 text-on-surface-variant whitespace-nowrap">
<div class="flex items-center gap-1"><span class="material-symbols-outlined text-[16px] text-outline">location_on</span><span>${r.city} ${r.district}</span></div>
</td>
<td class="py-4 px-4 whitespace-nowrap"><span class=" ${vm.statusBadgeClass(r.status)}">${vm.statusLabel(r.status)}</span></td>
<td class="py-4 px-5 text-right whitespace-nowrap">
<div class="inline-flex items-center gap-1.5">
<button class="px-2.5 py-1.5 rounded-lg font-label-sm text-label-sm font-semibold text-on-surface-variant hover:bg-surface-container-high" type="button" data-click="${vm.act(($event) => { vm.open(r); })}">Voir</button>
${(r.status === 'pending') ? html`
<button class="px-3 py-1.5 rounded-lg font-label-sm text-label-sm font-semibold bg-primary text-on-primary" type="button" ${(vm.busyId === r.id) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.accept(r, $event); })}">Accepter</button>
<button class="px-2.5 py-1.5 rounded-lg font-label-sm text-label-sm font-semibold border border-outline-variant" type="button" ${(vm.busyId === r.id) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.reject(r, $event); })}">Refuser</button>
` : ''}
</div>
</td>
</tr>
`) : html`
<tr><td class="py-8 px-5 text-center text-on-surface-variant" colspan="7">${vm.loaded ? 'Aucune demande pour ces filtres.' : 'Chargement…'}</td></tr>
`}
</tbody>
</table>

<div class="px-5 py-3.5 bg-surface-container-low border-t border-surface-container flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
<div>Affichage de <span class="font-semibold text-on-surface">${vm.filtered.length ? ((vm.page - 1) * vm.pageSize + 1) : 0} à ${vm.page * vm.pageSize > vm.filtered.length ? vm.filtered.length : vm.page * vm.pageSize}</span> sur <span class="font-semibold text-on-surface">${vm.filtered.length}</span> demandes</div>
<div class="flex items-center gap-1">
<button class="px-2.5 py-1 rounded-md border border-outline-variant" type="button" ${(vm.page <= 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page - 1); })}">Précédent</button>
${vm.each(vm.pages()).map((p, $index) => html`
${(p === vm.page) ? html`
<button class="px-3 py-1 rounded-md bg-primary text-on-primary font-semibold shadow-xs" type="button" data-click="${vm.act(($event) => { vm.goPage(p); })}">${p}</button>
` : html`
<button class="px-3 py-1 rounded-md hover:bg-surface-container-high text-on-surface" type="button" data-click="${vm.act(($event) => { vm.goPage(p); })}">${p}</button>
`}
`)}
<button class="px-2.5 py-1 rounded-md border border-outline-variant" type="button" ${(vm.page >= vm.lastPage()) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page + 1); })}">Suivant</button>
</div>
</div>
</section>

<section class="lg:hidden flex flex-col gap-md">
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((r, $index) => html`
<div class="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex flex-col gap-3">
<div class="flex items-start justify-between">
<div class="flex items-center gap-2.5">
<div class="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed font-bold text-sm flex items-center justify-center">${vm.initialsOf(r.client_name_snapshot)}</div>
<div>
<h3 class="font-bold text-on-surface text-sm">${r.client_name_snapshot || 'Client'}</h3>
<p class="font-caption text-caption text-outline">${vm.date(r.created_at, 'd MMM y')}</p>
</div>
</div>
<span class=" ${vm.statusBadgeClass(r.status)}">${vm.statusLabel(r.status)}</span>
</div>
<div class="bg-surface-container-low rounded-lg p-3 text-xs flex flex-col gap-1">
<div class="font-semibold text-on-surface">${r.title}</div>
<div class="text-on-surface-variant">${r.city} ${r.district}</div>
</div>
<div class="grid grid-cols-2 gap-2 pt-1">
<button class="py-2 px-3 rounded-lg border border-outline-variant font-label-sm font-semibold" type="button" data-click="${vm.act(($event) => { vm.open(r); })}">Voir</button>
${(r.status === 'pending') ? html`
<button class="py-2 px-3 rounded-lg bg-primary text-on-primary font-label-sm font-semibold" type="button" data-click="${vm.act(($event) => { vm.accept(r, $event); })}">Accepter</button>
` : ''}
</div>
</div>
`) : html`
<p class="text-sm text-on-surface-variant p-4">Aucune demande.</p>
`}
</section>
<div class="hidden">

<section class="mt-md rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
<button class="w-full px-lg py-md flex items-center justify-between bg-surface-container-low hover:bg-surface-container transition-colors text-left cursor-pointer" type="button">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[22px] text-primary">developer_mode</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md font-bold text-on-surface">États systèmes &amp; Spécifications techniques (Laravel 11 / Sanctum)</span>
<span class="font-caption text-caption text-on-surface-variant">États vides, skeletons de chargement, état erreur et endpoints REST API.</span>
</div>
</div>
<span class="material-symbols-outlined text-outline transition-transform duration-200" id="tech-chevron">expand_more</span>
</button>
<div class="hidden p-lg flex flex-col gap-xl border-t border-surface-container" id="tech-specs-panel">

<div class="p-md rounded-lg bg-surface-container-lowest flex flex-col gap-xs font-mono text-[12px] text-on-surface">
<div class="flex items-center gap-xs text-primary font-bold">
<span class="material-symbols-outlined text-[16px]">api</span>
<span>Contrats d'API REST Laravel 11 / Sanctum :</span>
</div>
<ul class="space-y-1 text-on-surface-variant pl-4 list-disc">
<li>
<span class="text-primary font-semibold">GET</span> <code class="text-on-surface">/api/artisan/requests</code> - Récupère les demandes paginées avec filtres (status, service_id, date_range)</li>
<li>
<span class="text-primary font-semibold">GET</span> <code class="text-on-surface">/api/artisan/requests/&#123;id&#125;</code> - Détail complet de la demande et coordonnées une fois acceptée</li>
<li>
<span class="text-tertiary font-semibold">PATCH</span> <code class="text-on-surface">/api/artisan/requests/&#123;id&#125;/accept</code> - Passage au statut 'accepted', libère le contact du client</li>
<li>
<span class="text-error font-semibold">PATCH</span> <code class="text-on-surface">/api/artisan/requests/&#123;id&#125;/reject</code> - Passage au statut 'rejected'</li>
<li>
<span class="text-secondary font-semibold">PATCH</span> <code class="text-on-surface">/api/artisan/requests/&#123;id&#125;/complete</code> - Clôture de la prestation pour solliciter l'avis</li>
</ul>
</div>

<div class="flex flex-col items-center justify-center p-xl rounded-xl bg-surface-container-low text-center">
<div class="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center text-outline mb-sm">
<span class="material-symbols-outlined text-[36px]">inbox</span>
</div>
<h4 class="font-headline-sm text-headline-sm font-semibold text-on-surface">Aucune demande pour le moment</h4>
<p class="font-body-md text-body-md text-on-surface-variant max-w-md mt-1 mb-md">
            Les demandes envoyées par les clients apparaîtront ici. Assurez-vous que votre profil, vos services et vos zones d’intervention sont bien renseignés pour améliorer votre visibilité.
          </p>
<a class="px-md py-xs h-10 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold hover:bg-primary-container transition-colors inline-flex items-center" href="#">
            Voir mon profil
          </a>
</div>

<div class="flex flex-col items-center justify-center p-lg rounded-xl bg-surface-container-low text-center border border-dashed border-outline-variant">
<span class="material-symbols-outlined text-outline text-[28px] mb-2">filter_alt_off</span>
<h5 class="font-semibold text-on-surface text-sm">Aucune demande trouvée</h5>
<p class="font-caption text-caption text-on-surface-variant max-w-sm mt-0.5 mb-3">
            Essayez de modifier vos filtres ou votre recherche pour afficher des résultats.
          </p>
<button class="px-3 py-1.5 rounded-lg border border-outline-variant text-label-sm font-label-sm font-semibold text-on-surface hover:bg-surface-container-lowest" type="button">
            Réinitialiser les filtres
          </button>
</div>

<div class="flex flex-col gap-xs">
<span class="font-label-sm text-label-sm uppercase font-semibold text-outline tracking-wider">Aperçu skeleton de chargement :</span>
<div class="bg-surface-container-lowest rounded-xl border border-surface-container p-4 space-y-3 animate-pulse">
<div class="flex items-center justify-between">
<div class="flex items-center gap-3">
<div class="w-9 h-9 rounded-full bg-surface-container-high">
</div>
<div class="space-y-1.5">
<div class="w-32 h-3 bg-surface-container-high rounded">
</div>
<div class="w-20 h-2.5 bg-surface-container-high rounded">
</div>
</div>
</div>
<div class="w-24 h-6 bg-surface-container-high rounded-full">
</div>
</div>
<div class="w-full h-10 bg-surface-container-low rounded-lg">
</div>
</div>
</div>

<div class="flex items-center justify-between p-md rounded-xl bg-error-container/40 text-on-surface">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[24px] text-error">cloud_off</span>
<div class="flex flex-col">
<h5 class="font-label-md text-label-md font-semibold text-on-surface">Impossible de charger vos demandes.</h5>
<p class="font-caption text-caption text-on-surface-variant">Une erreur est survenue lors de la synchronisation avec le serveur.</p>
</div>
</div>
<button class="px-md py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-sm text-label-sm font-semibold hover:bg-surface-container transition-colors shadow-sm" type="button">
            Réessayer
          </button>
</div>
</div>
</section>
</div>
</div>
</main>`;
