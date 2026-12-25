// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full">



<div class="flex flex-col md:flex-row md:items-center justify-between gap-sm pb-md">
<div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary">
<span>Gestion des utilisateurs</span>
<span class="material-symbols-outlined text-sm">chevron_right</span>
<span class="text-on-surface font-semibold">Clients</span>
</div>
<div class="flex items-center gap-sm">
<div class="inline-flex items-center gap-xs px-sm py-xxs rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm shadow-sm">
<span class="w-2 h-2 rounded-full bg-primary animate-ping">
</span>
<span class="font-medium text-xs">Grand Nokoué opérationnel (Bénin)</span>
</div>
</div>
</div>

<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-md mb-xl">
<div>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Clients</h1>
<p class="font-body-md text-body-md text-secondary mt-xxs">
        Consultez et gérez les comptes clients enregistrés sur ProcheArtisan à travers le Bénin.
      </p>
</div>
<div class="flex items-center gap-xs flex-wrap">
<button class="inline-flex items-center gap-xs h-10 px-md rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-all shadow-sm" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">
<span class="material-symbols-outlined text-base">sync</span>
<span>Actualiser</span>
</button>
<button class="inline-flex items-center gap-xs h-10 px-md rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-all shadow-sm" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<span class="material-symbols-outlined text-base">file_download</span>
<span>Exporter CSV</span>
</button>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mb-xl">

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between">
<div class="flex items-start justify-between">
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary uppercase tracking-wider font-semibold">Total clients</span>
<span class="font-headline-md text-headline-md text-on-surface font-bold mt-xxs">${vm.items.length}</span>
</div>
<div class="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined">group</span>
</div>
</div>
<div class="mt-sm flex items-center gap-xs font-caption text-caption">
<span class="inline-flex items-center text-primary font-semibold">
<span class="material-symbols-outlined text-xs mr-xxs">trending_up</span> +142
        </span>
<span class="text-secondary">ce mois-ci</span>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between">
<div class="flex items-start justify-between">
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary uppercase tracking-wider font-semibold">Clients actifs</span>
<span class="font-headline-md text-headline-md text-primary font-bold mt-xxs">${vm.activeCount()}</span>
</div>
<div class="w-10 h-10 rounded-lg bg-primary-container/15 text-primary flex items-center justify-center">
<span class="material-symbols-outlined">verified</span>
</div>
</div>
<div class="mt-sm flex items-center gap-xs font-caption text-caption">
<span class="px-xs py-xxs rounded bg-primary/10 text-primary font-semibold">97.2% des comptes</span>
<span class="text-secondary">en règle</span>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between">
<div class="flex items-start justify-between">
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary uppercase tracking-wider font-semibold">Clients suspendus</span>
<span class="font-headline-md text-headline-md text-error font-bold mt-xxs">${vm.suspendedCount()}</span>
</div>
<div class="w-10 h-10 rounded-lg bg-error-container text-on-error-container flex items-center justify-center">
<span class="material-symbols-outlined">block</span>
</div>
</div>
<div class="mt-sm flex items-center gap-xs font-caption text-caption">
<span class="px-xs py-xxs rounded bg-error-container text-on-error-container font-semibold">0.8% litiges</span>
<span class="text-secondary">ou abus signalés</span>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between">
<div class="flex items-start justify-between">
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary uppercase tracking-wider font-semibold">Nouveaux clients</span>
<span class="font-headline-md text-headline-md text-tertiary font-bold mt-xxs">${vm.newCount()}</span>
</div>
<div class="w-10 h-10 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
<span class="material-symbols-outlined">person_add</span>
</div>
</div>
<div class="mt-sm flex items-center gap-xs font-caption text-caption">
<span class="px-xs py-xxs rounded bg-secondary-container text-on-secondary-container font-semibold">7 derniers jours</span>
<span class="text-secondary">+18% vs sem. passée</span>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm mb-lg flex flex-col gap-md">

<div class="hidden flex flex-wrap items-center justify-between gap-sm pb-xs">
<div class="flex items-center gap-xs">
<span class="font-caption text-caption uppercase tracking-wider text-secondary">Aperçu interactif :</span>
<div class="inline-flex rounded-lg bg-surface-container-low p-xxs">
<button class="px-sm py-xxs rounded font-label-sm text-label-sm bg-on-surface text-surface transition-all" id="btn-state-real" type="button">
            Données réelles (${vm.items.length})
          </button>
<button class="px-sm py-xxs rounded font-label-sm text-label-sm bg-surface-container text-on-surface-variant hover:text-on-surface transition-all" id="btn-state-empty" type="button">
            État vide (0)
          </button>
<button class="px-sm py-xxs rounded font-label-sm text-label-sm bg-surface-container text-on-surface-variant hover:text-on-surface transition-all" id="btn-state-skeleton" type="button">
            Skeleton Loader
          </button>
</div>
</div>
<button class="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors flex items-center gap-xxs" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<span class="material-symbols-outlined text-sm">restart_alt</span>
<span>Réinitialiser les filtres</span>
</button>
</div>

<div class="grid grid-cols-1 md:grid-cols-12 gap-sm">

<div class="md:col-span-4 relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-secondary pointer-events-none text-lg">search</span>
<input class="w-full h-11 pl-xl pr-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary font-body-sm text-body-sm transition-all" placeholder="Rechercher un client... (nom, prénom, e-mail, téléphone)" type="search" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}">
</div>

<div class="md:col-span-2">
<select class="w-full h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer" data-value="${vm.statusFilter ?? ''}" data-change="${vm.act(($event) => { vm.statusFilter = vm.typed(vm.statusFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Statut : Tous</option>
<option value="active">Actif (${vm.activeCount()})</option>
<option value="suspended">Suspendu (${vm.suspendedCount()})</option>
</select>
</div>

<div class="md:col-span-2">
<select class="w-full h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer">
<option selected="" value="all">Toutes les dates</option>
<option value="today">Aujourd'hui</option>
<option value="7days">7 derniers jours</option>
<option value="30days">30 derniers jours</option>
<option value="custom">Période personnalisée</option>
</select>
</div>

<div class="md:col-span-2">
<select class="w-full h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer">
<option selected="" value="all">Toutes les villes</option>
<option value="cotonou">Cotonou</option>
<option value="calavi">Abomey-Calavi</option>
<option value="portonovo">Porto-Novo</option>
<option value="parakou">Parakou</option>
<option value="ouidah">Ouidah</option>
</select>
</div>

<div class="md:col-span-2">
<select class="w-full h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="recent">Plus récents d'abord</option>
<option value="oldest">Plus anciens</option>
<option value="name_asc">Nom A-Z</option>
<option value="requests_desc">Plus grand nb de demandes</option>
</select>
</div>
</div>
</div>

<div class="flex flex-col gap-md" id="view-real-data">

<div class="hidden lg:block bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead>
<tr class="bg-surface-container-low text-secondary font-caption text-caption uppercase tracking-wider">
<th class="py-sm px-md font-semibold" scope="col">Client</th>
<th class="py-sm px-md font-semibold" scope="col">Téléphone</th>
<th class="py-sm px-md font-semibold" scope="col">Email</th>
<th class="py-sm px-md font-semibold" scope="col">Ville</th>
<th class="py-sm px-md font-semibold text-center" scope="col">Demandes</th>
<th class="py-sm px-md font-semibold text-center" scope="col">Avis</th>
<th class="py-sm px-md font-semibold" scope="col">Inscription</th>
<th class="py-sm px-md font-semibold" scope="col">Statut</th>
<th class="py-sm px-md font-semibold text-right" scope="col">Actions</th>
</tr>
</thead>
<tbody class="text-body-sm font-body-sm text-on-surface">
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((c, $index) => html`
<tr class="hover:bg-surface-container-low/50 transition-colors${(c.account_status === 'suspended') ? ' bg-error-container' : ''}">
<td class="py-md px-md">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm shrink-0">
${vm.initialsOf(c)}
</div>
<div class="min-w-0">
<div class="font-label-md text-label-md text-on-surface font-semibold truncate">${c.first_name} ${c.last_name}</div>
<div class="font-mono text-caption text-secondary">#CLT-${c.id}</div>
</div>
</div>
</td>
<td class="py-md px-md font-mono text-xs text-on-surface-variant">${c.phone || '—'}</td>
<td class="py-md px-md text-on-surface-variant truncate max-w-[180px]">${c.email}</td>
<td class="py-md px-md">
<span class="inline-flex items-center gap-xxs">
<span class="material-symbols-outlined text-sm text-secondary">location_on</span>
<span>—</span>
</span>
</td>
<td class="py-md px-md text-center">
<span class="inline-flex items-center justify-center px-xs py-xxs rounded-full bg-surface-container text-on-surface font-semibold text-xs whitespace-nowrap">
${c.requests_count || 0} demandes
</span>
</td>
<td class="py-md px-md text-center">
<span class="inline-flex items-center gap-xxs text-xs text-secondary">
<span class="material-symbols-outlined text-sm text-amber-500" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-medium text-on-surface">${c.reviews_count || 0} avis</span>
</span>
</td>
<td class="py-md px-md text-secondary text-xs">${vm.date(c.created_at, 'dd MMM yyyy')}</td>
<td class="py-md px-md">
${(c.account_status === 'active') ? html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-label-sm text-xs font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
Actif
</span>
` : html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-error-container text-on-error-container font-label-sm text-xs font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-error"></span>
Suspendu
</span>
`}
</td>
<td class="py-md px-md text-right">
<div class="inline-flex items-center gap-xs">
<a class="h-8 px-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors inline-flex items-center" href="/admin/clients/${c.id}">Voir</a>
<a class="p-xxs rounded-lg text-secondary hover:bg-surface-container hover:text-primary transition-colors" href="/admin/clients/${c.id}/edit" title="Modifier">
<span class="material-symbols-outlined text-lg">edit</span>
</a>
</div>
</td>
</tr>
`) : html`
<tr><td class="py-lg px-md text-center text-secondary" colspan="9">Aucun client.</td></tr>
`}
</tbody>
</table>
</div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-md lg:hidden">
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((c, $index) => html`
<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between gap-sm${(c.account_status === 'suspended') ? ' bg-error-container' : ''}">
<div class="flex items-start justify-between">
<div class="flex items-center gap-sm">
<div class="w-12 h-12 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm shrink-0">
${vm.initialsOf(c)}
</div>
<div>
<div class="font-label-md text-label-md text-on-surface font-bold">${c.first_name} ${c.last_name}</div>
<div class="font-mono text-caption text-secondary">#CLT-${c.id}</div>
</div>
</div>
${(c.account_status === 'active') ? html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-label-sm text-xs font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
Actif
</span>
` : html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-error-container text-on-error-container font-label-sm text-xs font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-error"></span>
Suspendu
</span>
`}
</div>
<div class="grid grid-cols-2 gap-xs text-body-sm text-on-surface-variant pt-xs">
<div>
<span class="text-caption text-secondary block">Téléphone</span>
<span class="font-mono text-xs">${c.phone || '—'}</span>
</div>
<div>
<span class="text-caption text-secondary block">Email</span>
<span>${c.email}</span>
</div>
<div>
<span class="text-caption text-secondary block">Demandes</span>
<span class="font-semibold text-on-surface">${c.requests_count || 0} demandes</span>
</div>
<div>
<span class="text-caption text-secondary block">Avis laissés</span>
<span class="font-semibold text-on-surface">${c.reviews_count || 0} avis</span>
</div>
</div>
<div class="flex items-center justify-between pt-sm mt-xs border-t-0 bg-surface-container-low p-xs rounded-lg">
<span class="text-caption text-secondary">Inscrit le ${vm.date(c.created_at, 'dd MMM yyyy')}</span>
<div class="flex items-center gap-xs">
<a class="px-sm py-xxs rounded-lg bg-on-surface text-surface text-label-sm font-semibold" href="/admin/clients/${c.id}">Voir profil</a>
</div>
</div>
</div>
`) : html`
<p class="text-secondary text-center col-span-2">Aucun client.</p>
`}
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col sm:flex-row items-center justify-between gap-md">
<div class="flex items-center gap-md flex-wrap">
<span class="font-body-sm text-body-sm text-secondary">
          Affichage de <span class="font-semibold text-on-surface">${vm.pager.from(vm.filtered().length)}</span> à <span class="font-semibold text-on-surface">${vm.pager.to(vm.filtered().length)}</span> sur <span class="font-semibold text-on-surface">${vm.filtered().length}</span> clients
        </span>
<div class="flex items-center gap-xs font-body-sm text-body-sm text-secondary">
<span>Lignes par page :</span>
<select class="h-8 px-xs rounded bg-surface-container text-on-surface text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary" data-value="${vm.pager.perPage ?? ''}" data-change="${vm.act(($event) => { vm.pager.setPerPage($event.target.value); })}">
<option value="${10}">10</option>
<option value="${25}">25</option>
<option value="${50}">50</option>
<option value="${100}">100</option>
</select>
</div>
</div>
<nav class="flex items-center gap-xxs" aria-label="Pagination">
<button class="h-8 px-sm rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-colors font-label-sm text-label-sm disabled:opacity-40" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">Précédent</button>
${vm.each(vm.pager.pages(vm.filtered().length)).map((n, $index) => html`
<button class="w-8 h-8 rounded-lg text-xs flex items-center justify-center${(vm.pager.page === n) ? ' bg-primary' : ''}${(vm.pager.page === n) ? ' text-on-primary' : ''}${(vm.pager.page === n) ? ' font-bold' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
`)}
<button class="h-8 px-sm rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-colors font-label-sm text-label-sm" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.filtered().length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.filtered().length); })}">Suivant</button>
</nav>
</div>
</div>

<div class="hidden bg-surface-container-lowest rounded-xl p-3xl shadow-sm text-center flex-col items-center justify-center" id="view-empty-state">
<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-secondary mb-md">
<span class="material-symbols-outlined text-3xl">person_off</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface font-semibold">Aucun client trouvé</h3>
<p class="font-body-md text-body-md text-secondary mt-xs max-w-md">
      Aucun compte client ne correspond à vos critères de recherche ou de filtrage actuels dans le réseau ProcheArtisan.
    </p>
<button class="mt-lg inline-flex items-center gap-xs h-10 px-md rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:opacity-95 transition-all" type="button">
<span class="material-symbols-outlined text-sm">refresh</span>
<span>Réinitialiser les filtres</span>
</button>
</div>

<div class="hidden bg-surface-container-lowest rounded-xl shadow-sm p-md flex-col gap-md" id="view-skeleton-state">
<div class="flex items-center justify-between pb-sm border-b-0">
<div class="h-4 bg-surface-container rounded w-48 animate-pulse">
</div>
<div class="h-4 bg-surface-container rounded w-24 animate-pulse">
</div>
</div>
<div class="space-y-sm">
<div class="h-12 bg-surface-container-low rounded-lg animate-pulse">
</div>
<div class="h-12 bg-surface-container-low rounded-lg animate-pulse">
</div>
<div class="h-12 bg-surface-container-low rounded-lg animate-pulse">
</div>
<div class="h-12 bg-surface-container-low rounded-lg animate-pulse">
</div>
<div class="h-12 bg-surface-container-low rounded-lg animate-pulse">
</div>
</div>
<div class="flex items-center justify-between pt-sm">
<div class="h-6 bg-surface-container rounded w-36 animate-pulse">
</div>
<div class="h-6 bg-surface-container rounded w-48 animate-pulse">
</div>
</div>
</div>

<div class="fixed inset-0 bg-inverse-surface/50 backdrop-blur-sm z-50 hidden items-center justify-center p-md" id="suspension-modal">
<div class="bg-surface-container-lowest rounded-2xl shadow-xl max-w-lg w-full p-lg flex flex-col gap-md">
<div class="flex items-start justify-between">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-error-container text-on-error-container flex items-center justify-center shrink-0">
<span class="material-symbols-outlined">gavel</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Suspendre le compte client</h3>
<p class="font-caption text-caption text-secondary">Action administrative avec journalisation d'audit</p>
</div>
</div>
<button class="modal-close-btn text-secondary hover:text-on-surface p-xxs" type="button">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<div class="bg-error-container/10 p-sm rounded-lg flex items-start gap-xs">
<span class="material-symbols-outlined text-error text-base shrink-0 mt-xxs">warning</span>
<p class="font-body-sm text-body-sm text-on-surface">
          Vous êtes sur le point de suspendre le compte de <strong class="font-bold text-on-surface" id="suspend-client-name">ce client</strong>. 
          Le client ne pourra plus déposer de demandes d'interventions, ni contacter d'artisans.
        </p>
</div>
<div class="flex flex-col gap-xs">
<label class="font-label-md text-label-md text-on-surface font-semibold" for="suspension-reason">
          Motif de la suspension <span class="text-error">*</span>
</label>
<select class="h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary" id="suspension-reason">
<option value="">Sélectionnez un motif officiel...</option>
<option value="abuse">Signalements répétés pour comportement abusif</option>
<option value="unpaid">Non-respect des engagements contractuels ou impayés</option>
<option value="spam">Dépôt de fausses demandes / Spam d'artisans</option>
<option value="identity">Usurpation d'identité ou coordonnées erronées</option>
<option value="other">Autre motif administratif</option>
</select>
</div>
<div class="flex flex-col gap-xs">
<label class="font-label-md text-label-md text-on-surface font-semibold" for="suspension-details">
          Commentaire interne (visible uniquement par les administrateurs)
        </label>
<textarea class="p-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" id="suspension-details" placeholder="Précisez les références de ticket ou détails du litige..." rows="3">
</textarea>
</div>
<div class="flex items-center justify-end gap-xs pt-xs">
<button class="modal-close-btn h-10 px-md rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors" type="button">
          Annuler
        </button>
<button class="modal-close-btn h-10 px-md rounded-lg bg-error text-on-error font-label-md text-label-md shadow-sm hover:opacity-90 transition-all flex items-center gap-xs" type="button">
<span class="material-symbols-outlined text-sm">block</span>
<span>Confirmer la suspension</span>
</button>
</div>
</div>
</div>

<div class="fixed inset-0 bg-inverse-surface/50 backdrop-blur-sm z-50 hidden items-center justify-center p-md" id="reactivation-modal">
<div class="bg-surface-container-lowest rounded-2xl shadow-xl max-w-lg w-full p-lg flex flex-col gap-md">
<div class="flex items-start justify-between">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined">restart_alt</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Réactiver le compte client</h3>
<p class="font-caption text-caption text-secondary">Rétablissement immédiat des privilèges d'accès</p>
</div>
</div>
<button class="modal-close-btn text-secondary hover:text-on-surface p-xxs" type="button">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant">
        Souhaitez-vous lever la suspension du compte de <strong class="font-bold text-on-surface" id="reactivate-client-name">Mariam Houndégla</strong> ?
        Le client pourra à nouveau se connecter, formuler des requêtes d'artisans et noter les prestations.
      </p>
<div class="flex items-center justify-end gap-xs pt-xs">
<button class="modal-close-btn h-10 px-md rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors" type="button">
          Annuler
        </button>
<button class="modal-close-btn h-10 px-md rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:opacity-90 transition-all flex items-center gap-xs" type="button">
<span class="material-symbols-outlined text-sm">check_circle</span>
<span>Réactiver ce compte</span>
</button>
</div>
</div>
</div>
</div>
</main>`;
