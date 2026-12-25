// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full">

<div class="flex flex-col gap-sm mb-lg">

<div class="flex flex-wrap items-center justify-between gap-sm">
<nav class="flex items-center gap-xs text-secondary font-label-sm text-label-sm">
<span class="hover:text-on-surface transition-colors cursor-pointer">CATALOGUE</span>
<span class="material-symbols-outlined text-sm">chevron_right</span>
<span class="text-primary font-bold">SERVICES</span>
</nav>
<div class="flex items-center gap-xs px-sm py-xxs rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse">
</span>
<span>Catalogue synchronisé (Bénin UTC+1)</span>
</div>
</div>

<div class="flex flex-col md:flex-row md:items-center justify-between gap-md mt-xxs">
<div>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Services</h1>
<p class="font-body-md text-body-md text-secondary mt-xxs">
          Gérez les prestations du catalogue disponibles pour les artisans et clients sur ProcheArtisan.
        </p>
</div>
<div class="flex items-center gap-sm shrink-0">
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-all shadow-sm font-label-md text-label-md" id="btnExportCsv" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<span class="material-symbols-outlined text-lg">download</span>
<span>Exporter CSV</span>
</button>
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary transition-all shadow-md font-label-md text-label-md" id="btnOpenNewServiceModal" type="button" data-click="${vm.act(($event) => { vm.showForm = true; })}">
<span class="material-symbols-outlined text-lg">add</span>
<span>Ajouter un service</span>
</button>
</div>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-md mb-lg">

<div class="relative overflow-hidden p-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<div class="p-xs rounded-lg bg-surface-container text-secondary">
<span class="material-symbols-outlined text-xl">handyman</span>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container text-on-surface-variant font-caption text-caption">
          +4 ce mois
        </span>
</div>
<div class="mt-md">
<div class="font-display text-display text-on-surface leading-none">${vm.items.length}</div>
<div class="font-title text-title text-on-surface mt-xs">Total services</div>
<p class="font-body-sm text-body-sm text-secondary">Prestations référencées</p>
</div>
<div class="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-surface-container/50 pointer-events-none">
</div>
</div>

<div class="relative overflow-hidden p-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<div class="p-xs rounded-lg bg-primary/10 text-primary">
<span class="material-symbols-outlined text-xl">check_circle</span>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-semibold">
          93.9% du pool
        </span>
</div>
<div class="mt-md">
<div class="font-display text-display text-primary leading-none">${vm.activeCount()}</div>
<div class="font-title text-title text-on-surface mt-xs">Services actifs</div>
<p class="font-body-sm text-body-sm text-secondary">Disponibles au catalogue public</p>
</div>
<div class="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-primary/5 pointer-events-none">
</div>
</div>

<div class="relative overflow-hidden p-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<div class="p-xs rounded-lg bg-surface-container-high text-secondary">
<span class="material-symbols-outlined text-xl">pause_circle</span>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container-high text-secondary font-caption text-caption">
          En révision
        </span>
</div>
<div class="mt-md">
<div class="font-display text-display text-secondary leading-none">${vm.inactiveCount()}</div>
<div class="font-title text-title text-on-surface mt-xs">Services inactifs</div>
<p class="font-body-sm text-body-sm text-secondary">Désactivés ou en révision</p>
</div>
<div class="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-surface-container-high/40 pointer-events-none">
</div>
</div>

<div class="relative overflow-hidden p-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<div class="p-xs rounded-lg bg-tertiary-fixed text-tertiary">
<span class="material-symbols-outlined text-xl">engineering</span>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-tertiary-fixed text-tertiary font-caption text-caption font-semibold">
          2.1 / artisan
        </span>
</div>
<div class="mt-md">
<div class="font-display text-display text-on-surface leading-none">312</div>
<div class="font-title text-title text-on-surface mt-xs">Artisans associés</div>
<p class="font-body-sm text-body-sm text-secondary">Associations actives sur profils</p>
</div>
<div class="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-tertiary-fixed/30 pointer-events-none">
</div>
</div>
</div>

<div class="p-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md mb-md">

<div class="flex flex-wrap items-center justify-between gap-sm">
<div class="hidden inline-flex p-xxs rounded-lg bg-surface-container gap-xxs">
<button class="px-sm py-xxs rounded-md bg-surface-container-lowest text-primary font-label-sm text-label-sm shadow-sm transition-all flex items-center gap-xs" id="tabRealData">
<span class="w-2 h-2 rounded-full bg-primary">
</span>
<span>Données réelles (${vm.items.length})</span>
</button>
<button class="px-sm py-xxs rounded-md text-secondary hover:text-on-surface font-label-sm text-label-sm transition-all flex items-center gap-xs" id="tabSkeletonLoader">
<span class="material-symbols-outlined text-sm">hourglass_empty</span>
<span>Skeleton Loader</span>
</button>
<button class="px-sm py-xxs rounded-md text-secondary hover:text-on-surface font-label-sm text-label-sm transition-all flex items-center gap-xs" id="tabEmptyState">
<span class="material-symbols-outlined text-sm">folder_off</span>
<span>État vide (0)</span>
</button>
</div>
<div class="text-secondary font-caption text-caption flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">info</span>
        Filtres multi-critères synchronisés en temps réel
      </div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-sm items-center">

<div class="lg:col-span-4 relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-secondary pointer-events-none text-lg">search</span>
<input class="w-full h-10 pl-xl pr-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary font-body-sm text-body-sm transition-all" id="searchInput" placeholder="Rechercher un service, mot-clé, code..." type="search" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}">
</div>

<div class="lg:col-span-3">
<select class="w-full h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer transition-all" id="filterCategory" data-value="${vm.categoryFilter ?? ''}" data-change="${vm.act(($event) => { vm.categoryFilter = vm.typed(vm.categoryFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="${''}">Toutes les catégories</option>
${vm.each(vm.categories).map((c, $index) => html`
<option value="${c.id}">${c.name}</option>
`)}
</select>
</div>

<div class="lg:col-span-2">
<select class="w-full h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer transition-all" id="filterStatus" data-value="${vm.statusFilter ?? ''}" data-change="${vm.act(($event) => { vm.statusFilter = vm.typed(vm.statusFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Tous les statuts</option>
<option value="ACTIF">Actif (${vm.activeCount()})</option>
<option value="INACTIF">Inactif (${vm.inactiveCount()})</option>
</select>
</div>

<div class="lg:col-span-2">
<select class="w-full h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer transition-all" id="filterSort" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="name-asc">Nom (A - Z)</option>
<option value="name-desc">Nom (Z - A)</option>
</select>
</div>

<div class="lg:col-span-1 flex justify-end">
<button class="w-full h-10 flex items-center justify-center gap-xxs px-xs rounded-lg text-secondary hover:text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm" id="btnResetFilters" title="Réinitialiser tous les filtres" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<span class="material-symbols-outlined text-base">restart_alt</span>
<span class="lg:hidden">Réinitialiser</span>
</button>
</div>
</div>
</div>

<div class="flex flex-col bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-lg transition-all" id="containerRealData">
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low/70 font-label-sm text-label-sm text-secondary uppercase tracking-wider">
<th class="py-sm px-md font-semibold" scope="col">Service</th>
<th class="py-sm px-md font-semibold" scope="col">Catégorie</th>
<th class="py-sm px-md font-semibold max-w-xs" scope="col">Description</th>
<th class="py-sm px-md font-semibold text-center whitespace-nowrap" scope="col">Artisans</th>
<th class="py-sm px-md font-semibold text-center" scope="col">Statut</th>
<th class="py-sm px-md font-semibold whitespace-nowrap" scope="col">Création</th>
<th class="py-sm px-md font-semibold text-right" scope="col">Actions</th>
</tr>
</thead>
<tbody class="font-body-sm text-body-sm text-on-surface" id="servicesTableBody">
${(vm.error) ? html`
<tr><td class="py-sm px-md text-error" colspan="7">${vm.error}</td></tr>
` : ''}
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((s, $index) => html`
<tr class="hover:bg-surface-container-low/50 transition-colors group">
<td class="py-sm px-md">
<div class="flex items-center gap-sm">
<div class="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-lg">handyman</span>
</div>
<div class="min-w-0">
<span class="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors block truncate">${s.name}</span>
<span class="font-mono font-caption text-caption text-secondary">${s.slug}</span>
</div>
</div>
</td>
<td class="py-sm px-md whitespace-nowrap">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-sm text-tertiary">category</span>
${vm.categoryName(s.category_id)}
</span>
</td>
<td class="py-sm px-md max-w-xs text-secondary truncate">${s.description || '—'}</td>
<td class="py-sm px-md text-center whitespace-nowrap shrink-0">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm font-semibold">#${s.id}</span>
</td>
<td class="py-sm px-md text-center whitespace-nowrap">
${(s.is_active) ? html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
Actif
</span>
` : html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container-high text-secondary font-label-sm text-label-sm font-semibold">Inactif</span>
`}
</td>
<td class="py-sm px-md whitespace-nowrap text-secondary">—</td>
<td class="py-sm px-md text-right whitespace-nowrap">
<div class="inline-flex items-center gap-xxs">
<button class="p-xs rounded-lg text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" type="button" title="Activer / désactiver" data-click="${vm.act(($event) => { vm.toggle(s); })}">
<span class="material-symbols-outlined text-lg">${s.is_active ? 'toggle_on' : 'toggle_off'}</span>
</button>
</div>
</td>
</tr>
`) : html`
<tr><td class="py-lg px-md text-center text-secondary" colspan="7">Aucun service.</td></tr>
`}
</tbody>
</table>
</div>

<div class="p-md bg-surface-container-low/40 flex flex-col sm:flex-row items-center justify-between gap-md font-body-sm text-body-sm">
<div class="flex items-center gap-md text-secondary">
<span>Affichage de <span class="font-semibold text-on-surface">${vm.pager.from(vm.filtered().length)}</span> à <span class="font-semibold text-on-surface">${vm.pager.to(vm.filtered().length)}</span> sur <span class="font-semibold text-on-surface">${vm.filtered().length}</span> services</span>
<div class="flex items-center gap-xs">
<label class="font-caption text-caption uppercase tracking-wider" for="rowsPerPage">Lignes :</label>
<select class="h-8 px-xs rounded bg-surface-container text-on-surface text-xs focus:outline-none focus:ring-1 focus:ring-primary" id="rowsPerPage" data-value="${vm.pager.perPage ?? ''}" data-change="${vm.act(($event) => { vm.pager.setPerPage($event.target.value); })}">
<option value="${10}">10</option>
<option value="${25}">25</option>
<option value="${50}">50</option>
</select>
</div>
</div>
<nav class="flex items-center gap-xxs">
<button class="px-sm py-xs rounded-lg bg-surface-container text-secondary hover:text-on-surface hover:bg-surface-container-high transition-colors disabled:opacity-40 font-label-sm text-label-sm" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">
<span class="material-symbols-outlined text-sm align-middle">chevron_left</span>
<span>Précédent</span>
</button>
${vm.each(vm.pager.pages(vm.filtered().length)).map((n, $index) => html`
<button class="w-8 h-8 rounded-lg font-semibold text-xs${(vm.pager.page === n) ? ' bg-primary' : ''}${(vm.pager.page === n) ? ' text-on-primary' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
`)}
<button class="px-sm py-xs rounded-lg bg-surface-container text-secondary hover:text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.filtered().length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.filtered().length); })}">
<span>Suivant</span>
<span class="material-symbols-outlined text-sm align-middle">chevron_right</span>
</button>
</nav>
</div>
</div>

<div class="hidden flex flex-col bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-lg" id="containerSkeleton">
<div class="p-md space-y-md animate-pulse">
<div class="h-8 bg-surface-container rounded w-1/4">
</div>
<div class="space-y-sm">
<div class="h-12 bg-surface-container-low rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container-low rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container-low rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container-low rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container-low rounded-lg w-full">
</div>
</div>
<div class="flex justify-between items-center pt-md">
<div class="h-6 bg-surface-container rounded w-48">
</div>
<div class="h-8 bg-surface-container rounded w-64">
</div>
</div>
</div>
</div>

<div class="hidden flex-col items-center justify-center p-3xl bg-surface-container-lowest rounded-xl shadow-sm text-center mb-lg" id="containerEmptyState">
<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-secondary mb-md">
<span class="material-symbols-outlined text-3xl">build_circle</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Aucun service ne correspond à votre recherche</h3>
<p class="font-body-md text-body-md text-secondary max-w-md mt-xs mb-lg">
      Vérifiez les mots-clés saisis ou réinitialisez vos filtres pour afficher l'ensemble du catalogue ProcheArtisan.
    </p>
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors">
<span class="material-symbols-outlined text-lg">filter_alt_off</span>
<span>Effacer tous les filtres</span>
</button>
</div>

<div class="grid grid-cols-1 lg:grid-cols-3 gap-md mb-xl">
<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
<div>
<div class="flex items-center justify-between">
<span class="font-title text-title text-on-surface">Couverture par métier</span>
<span class="material-symbols-outlined text-secondary">pie_chart</span>
</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Répartition des 148 prestations sur 8 corps d'état</p>
<div class="space-y-xs mt-md">
<div>
<div class="flex justify-between text-xs font-semibold mb-xxs">
<span>Plomberie &amp; Sanitaire</span>
<span class="text-primary font-mono">28 services</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container overflow-hidden">
<div class="h-full bg-primary rounded-full" style="width: 24%">
</div>
</div>
</div>
<div>
<div class="flex justify-between text-xs font-semibold mb-xxs">
<span>Électricité du bâtiment</span>
<span class="text-primary font-mono">24 services</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container overflow-hidden">
<div class="h-full bg-primary rounded-full" style="width: 21%">
</div>
</div>
</div>
<div>
<div class="flex justify-between text-xs font-semibold mb-xxs">
<span>Climatisation &amp; Froid</span>
<span class="text-primary font-mono">19 services</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container overflow-hidden">
<div class="h-full bg-primary rounded-full" style="width: 16%">
</div>
</div>
</div>
</div>
</div>
<div class="pt-md mt-md flex items-center justify-between text-caption font-caption text-secondary">
<span>Dernière mise à jour catalogue</span>
<span>Aujourd'hui, 09:42</span>
</div>
</div>
<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
<div>
<div class="flex items-center justify-between">
<span class="font-title text-title text-on-surface">Top Prestations Demandées</span>
<span class="material-symbols-outlined text-secondary">trending_up</span>
</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Volume de requêtes clients sur Cotonou &amp; environs</p>
<div class="mt-md space-y-sm">
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs">
<span class="font-label-sm text-label-sm font-bold text-primary">#1</span>
<span class="font-label-sm text-label-sm text-on-surface">Dépannage climatiseur split</span>
</div>
<span class="font-mono text-caption text-secondary">184 demandes</span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs">
<span class="font-label-sm text-label-sm font-bold text-primary">#2</span>
<span class="font-label-sm text-label-sm text-on-surface">Recherche fuite encastrée</span>
</div>
<span class="font-mono text-caption text-secondary">152 demandes</span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs">
<span class="font-label-sm text-label-sm font-bold text-primary">#3</span>
<span class="font-label-sm text-label-sm text-on-surface">Court-circuit tableau disjoncteur</span>
</div>
<span class="font-mono text-caption text-secondary">119 demandes</span>
</div>
</div>
</div>
<button class="mt-md text-left text-primary font-label-sm text-label-sm font-semibold hover:underline flex items-center gap-xxs">
        Consulter le rapport analytique complet
        <span class="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
<div>
<div class="flex items-center justify-between">
<span class="font-title text-title text-on-surface">Actions de Conformité</span>
<span class="material-symbols-outlined text-secondary">verified_user</span>
</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Contrôle qualité de l'intitulé des services</p>
<div class="mt-md p-sm rounded-lg bg-secondary-container/30">
<div class="flex items-start gap-xs">
<span class="material-symbols-outlined text-tertiary text-lg mt-0.5">tips_and_updates</span>
<div>
<div class="font-label-sm text-label-sm text-on-secondary-container font-semibold">9 prestations sans artisan affilié</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">
                Les prestations inactives ou orphelines sont masquées du moteur client pour garantir un taux de réponse optimal.
              </p>
</div>
</div>
</div>
</div>
<div class="flex gap-xs mt-md">
<button class="flex-1 py-xs px-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors text-center" type="button" data-click="${vm.act(($event) => { vm.clearCache(); })}">
          Vider le cache
        </button>
<button class="flex-1 py-xs px-sm rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm transition-colors text-center whitespace-nowrap min-w-0 shrink-0 truncate" type="button" title="${'Voir les ' + vm.inactiveCount() + ' inactifs'}" data-click="${vm.act(($event) => { vm.showInactive(); })}">Voir les ${vm.inactiveCount()} inactifs</button>
</div>
</div>
</div>

<div class="hidden fixed inset-0 z-50 overflow-hidden pointer-events-none transition-all duration-300" id="serviceDetailDrawer">

<div class="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300" id="drawerBackdrop">
</div>
<div class="absolute inset-y-0 right-0 max-w-full flex pl-10">
<div class="w-screen max-w-md bg-surface-container-lowest shadow-2xl transform translate-x-full transition-transform duration-300 pointer-events-auto flex flex-col justify-between overflow-y-auto" id="drawerPanel">

<div class="p-lg bg-surface-container-low flex items-start justify-between">
<div class="flex items-center gap-sm">
<div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-2xl" id="drawerIcon">water_drop</span>
</div>
<div>
<span class="inline-block px-xs py-xxs rounded bg-surface text-secondary font-caption text-caption font-semibold" id="drawerBadgeCategory">Plomberie &amp; Sanitaire</span>
<h2 class="font-headline-sm text-headline-sm text-on-surface leading-tight mt-xxs" id="drawerTitle">Réparation de fuite d'eau</h2>
<span class="font-mono text-caption text-secondary" id="drawerSlug">srv-plumb-01</span>
</div>
</div>
<button class="p-xs rounded-lg text-secondary hover:text-on-surface hover:bg-surface-container transition-colors">
<span class="material-symbols-outlined">close</span>
</button>
</div>

<div class="p-lg flex-1 space-y-lg">

<div>
<span class="font-caption text-caption uppercase tracking-wider text-secondary">Description Technique</span>
<p class="font-body-md text-body-md text-on-surface mt-xs leading-relaxed" id="drawerDescription">
              Diagnostic et colmatage rapide de fuites sur tuyauteries cuivre, PER et PVC. Comprend le contrôle de pression d'eau, le changement de joint de bride et la soudure d'appoint d'urgence en habitat résidentiel ou local pro.
            </p>
</div>

<div class="grid grid-cols-2 gap-sm">
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-caption text-caption text-secondary">Statut catalogue</span>
<div class="mt-xxs flex items-center gap-xs font-label-md text-label-md text-primary font-semibold" id="drawerStatusPill">
<span class="w-2 h-2 rounded-full bg-primary">
</span>
<span>Actif</span>
</div>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-caption text-caption text-secondary">Date de création</span>
<div class="mt-xxs font-label-md text-label-md text-on-surface font-semibold" id="drawerCreatedAt">
                15 Janv. 2026
              </div>
</div>
</div>

<div>
<div class="flex items-center justify-between mb-sm">
<div>
<span class="font-label-md text-label-md text-on-surface font-semibold">Artisans affiliés</span>
<span class="ml-xxs px-xs py-xxs rounded-full bg-secondary-container text-on-secondary-container font-caption text-caption font-semibold" id="drawerArtisanCount">52</span>
</div>
<button class="text-primary font-label-sm text-label-sm hover:underline">
                Voir les 52
              </button>
</div>

<div class="space-y-xs">
<div class="flex items-center justify-between p-xs rounded-lg hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold">
                    KA
                  </div>
<div>
<div class="font-label-sm text-label-sm font-semibold text-on-surface">Koffi Agbossou</div>
<div class="font-caption text-caption text-secondary flex items-center gap-xxs">
<span class="material-symbols-outlined text-xs">location_on</span>
                      Cotonou (Cadjehoun)
                    </div>
</div>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-xs">verified</span>
                  Vérifié
                </span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center text-xs font-bold">
                    SD
                  </div>
<div>
<div class="font-label-sm text-label-sm font-semibold text-on-surface">Séraphin Dossou</div>
<div class="font-caption text-caption text-secondary flex items-center gap-xxs">
<span class="material-symbols-outlined text-xs">location_on</span>
                      Abomey-Calavi (Akassato)
                    </div>
</div>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-xs">verified</span>
                  Vérifié
                </span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg hover:bg-surface-container-low transition-colors">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-xs font-bold">
                    AT
                  </div>
<div>
<div class="font-label-sm text-label-sm font-semibold text-on-surface">Armand Tossou</div>
<div class="font-caption text-caption text-secondary flex items-center gap-xxs">
<span class="material-symbols-outlined text-xs">location_on</span>
                      Cotonou (Fidjrossè)
                    </div>
</div>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-xs">verified</span>
                  Vérifié
                </span>
</div>
</div>
</div>

<div>
<span class="font-caption text-caption uppercase tracking-wider text-secondary">Historique récent des demandes</span>
<div class="mt-xs space-y-xs">
<div class="p-xs rounded-lg bg-surface-container-low text-xs flex justify-between">
<span>Demande #DEM-4921 (Fidjrossè)</span>
<span class="text-primary font-semibold">Réalisée</span>
</div>
<div class="p-xs rounded-lg bg-surface-container-low text-xs flex justify-between">
<span>Demande #DEM-4903 (Haie Vive)</span>
<span class="text-secondary font-semibold">En cours</span>
</div>
</div>
</div>
</div>

<div class="p-md bg-surface-container-low flex items-center justify-between gap-sm">
<button class="px-md py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md">
            Fermer
          </button>
<div class="flex items-center gap-xs">
<button class="px-md py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary transition-colors font-label-md text-label-md flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">edit</span>
<span>Modifier le service</span>
</button>
</div>
</div>
</div>
</div>
</div>

${(vm.showForm) ? html`
<div class="fixed inset-0 z-50 flex items-center justify-center p-md bg-inverse-surface/40 backdrop-blur-sm" id="newServiceModal">
<div class="w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95">
<div class="p-lg bg-surface-container-low flex items-center justify-between">
<div class="flex items-center gap-xs">
<div class="p-xs rounded-lg bg-primary/10 text-primary">
<span class="material-symbols-outlined text-xl">add_circle</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Ajouter un service</h3>
<p class="font-body-sm text-body-sm text-secondary">Enregistrement d'une nouvelle prestation au catalogue</p>
</div>
</div>
<button class="p-xs rounded-lg text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" type="button" data-click="${vm.act(($event) => { vm.showForm = false; })}">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<form class="p-lg space-y-md" id="newServiceForm" data-submit="${vm.act(($event) => { vm.add(); })}">

<div>
<label class="block font-label-sm text-label-sm text-on-surface mb-xxs font-semibold">Intitulé du service *</label>
<input class="w-full h-10 px-sm rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm" placeholder="Ex: Réparation chauffe-eau électrique" required="" type="text" name="svcName" data-value="${vm.name ?? ''}" data-input="${vm.act(($event) => { vm.name = vm.typed(vm.name, $event.target.value); })}">
</div>

<div>
<label class="block font-label-sm text-label-sm text-on-surface mb-xxs font-semibold">Catégorie mère métier *</label>
<select class="w-full h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary" required="" name="svcCat" data-value="${vm.category_id ?? ''}" data-change="${vm.act(($event) => { vm.category_id = vm.typed(vm.category_id, $event.target.value); })}">
<option value="${null}">Sélectionnez une catégorie...</option>
${vm.each(vm.categories).map((c, $index) => html`
<option value="${c.id}">${c.name}</option>
`)}
</select>
</div>
<div>
<label class="block font-label-sm text-label-sm text-on-surface mb-xxs font-semibold">Description</label>
<textarea class="w-full p-sm rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm" placeholder="Décrivez les opérations couvertes par cette prestation..." rows="3" name="svcDesc" data-value="${vm.description ?? ''}" data-input="${vm.act(($event) => { vm.description = vm.typed(vm.description, $event.target.value); })}"></textarea>
</div>
${(vm.error) ? html` <p class="text-error font-label-sm">${vm.error}</p> ` : ''}
<div class="flex items-center justify-end gap-sm pt-sm">
<button class="px-md py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md" type="button" data-click="${vm.act(($event) => { vm.showForm = false; })}">Annuler</button>
<button class="px-md py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary transition-colors font-label-md text-label-md shadow-sm" type="submit">Créer la prestation</button>
</div>
</form>
</div>
</div>
` : ''}

<div class="fixed inset-0 z-50 hidden items-center justify-center p-md bg-inverse-surface/40 backdrop-blur-sm" id="artisansListModal">
<div class="w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden animate-in fade-in">
<div class="p-lg bg-surface-container-low flex items-center justify-between">
<div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Artisans affiliés</h3>
<p class="font-body-sm text-body-sm text-secondary" id="artisanModalSubtitle">Prestation : Réparation de fuite d'eau (52 artisans)</p>
</div>
<button class="p-xs rounded-lg text-secondary hover:text-on-surface hover:bg-surface-container transition-colors">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<div class="p-lg max-h-96 overflow-y-auto space-y-xs">
<div class="flex items-center justify-between p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center">KA</div>
<div>
<div class="font-label-md text-label-md font-semibold text-on-surface">Koffi Agbossou</div>
<div class="font-caption text-caption text-secondary">Cotonou (Cadjehoun) • Note: 4.9 ★ (48 avis)</div>
</div>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-primary/10 text-primary font-caption text-caption font-semibold">Disponible</span>
</div>
<div class="flex items-center justify-between p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-tertiary-fixed text-tertiary font-bold flex items-center justify-center">SD</div>
<div>
<div class="font-label-md text-label-md font-semibold text-on-surface">Séraphin Dossou</div>
<div class="font-caption text-caption text-secondary">Abomey-Calavi • Note: 4.8 ★ (32 avis)</div>
</div>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-primary/10 text-primary font-caption text-caption font-semibold">Disponible</span>
</div>
<div class="flex items-center justify-between p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container font-bold flex items-center justify-center">AT</div>
<div>
<div class="font-label-md text-label-md font-semibold text-on-surface">Armand Tossou</div>
<div class="font-caption text-caption text-secondary">Cotonou (Fidjrossè) • Note: 4.7 ★ (19 avis)</div>
</div>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-surface-container text-secondary font-caption text-caption">En intervention</span>
</div>
</div>
<div class="p-md bg-surface-container-low flex justify-end">
<button class="px-md py-xs rounded-lg bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors">
          Fermer
        </button>
</div>
</div>
</div>
${(vm.toastVisible) ? html`
<div class="fixed top-6 right-6 z-50 flex items-center gap-xs px-md py-sm rounded-lg bg-inverse-surface text-inverse-on-surface shadow-xl font-label-md text-label-md">
<span class="material-symbols-outlined text-primary-fixed">check_circle</span>
<span>${vm.toastMessage}</span>
</div>
` : ''}
</div>

</main>`;
