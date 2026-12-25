// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full gap-lg">

<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm bg-surface-container-low px-lg py-sm rounded-xl">
<div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary">
<span class="font-semibold text-on-surface-variant">Activité</span>
<span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
<span class="font-semibold text-primary">Demandes</span>
</div>
<div class="flex items-center gap-md">
<div class="flex items-center gap-xs text-on-surface-variant font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-primary animate-ping">
</span>
<span class="font-semibold text-primary">API Sync</span>
<span class="text-secondary">· Synchronisé il y a 32s</span>
</div>
<div class="hidden md:flex items-center gap-xs px-xs py-xxs rounded bg-surface-container font-caption text-caption text-secondary">
<span class="material-symbols-outlined text-xs">cloud_done</span>
<span>Cotonou DC-1</span>
</div>
</div>
</div>

<div class="flex flex-col lg:flex-row lg:items-end justify-between gap-md">
<div class="flex flex-col gap-xxs">
<div class="flex items-center gap-sm">
<span class="p-xs rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
<span class="material-symbols-outlined text-headline-sm">assignment</span>
</span>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Demandes de prestations</h1>
</div>
<p class="font-body-md text-body-md text-secondary max-w-2xl">
        Suivez les demandes de prestations et les mises en relation directes entre clients et artisans partenaires à travers tout le Bénin.
      </p>
</div>

<div class="flex flex-wrap items-center gap-sm">

<div class="hidden flex items-center p-xxs rounded-xl bg-surface-container-high shadow-inner text-label-sm font-label-sm">
<button class="px-sm py-xs rounded-lg bg-surface-container-lowest text-on-surface shadow-sm font-semibold transition-all flex items-center gap-xs" id="btn-state-real">
<span>Données réelles</span>
<span class="px-xs py-xxs rounded-full bg-primary/10 text-primary font-bold text-caption">${vm.all.length}</span>
</button>
<button class="px-sm py-xs rounded-lg text-secondary hover:text-on-surface transition-all" id="btn-state-skeleton">
          Skeleton Loader
        </button>
<button class="px-sm py-xs rounded-lg text-secondary hover:text-on-surface transition-all flex items-center gap-xs" id="btn-state-empty">
<span>État vide</span>
<span class="text-caption text-secondary">(0)</span>
</button>
</div>

<button class="h-10 px-md rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-highest transition-colors font-label-md text-label-md flex items-center gap-xs shadow-sm" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<span class="material-symbols-outlined text-lg">download</span>
<span>Exporter CSV</span>
</button>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-md">

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-sm">
<div class="flex items-center justify-between">
<span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Total demandes</span>
<span class="p-xs rounded-lg bg-surface-container text-secondary">
<span class="material-symbols-outlined text-lg">stacked_line_chart</span>
</span>
</div>
<div>
<div class="font-display text-display text-on-surface leading-tight">${vm.all.length}</div>
<div class="flex items-center gap-xs mt-xs text-primary font-label-sm text-label-sm">
<span class="material-symbols-outlined text-sm font-bold">trending_up</span>
<span class="font-bold">+18 ce mois</span>
<span class="text-secondary font-normal">flux continu</span>
</div>
</div>
</div>

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-sm">
<div class="flex items-center justify-between">
<span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">En attente</span>
<span class="p-xs rounded-lg bg-amber-50 text-amber-700">
<span class="material-symbols-outlined text-lg">hourglass_top</span>
</span>
</div>
<div>
<div class="font-display text-display text-on-surface leading-tight">${vm.count('pending')}</div>
<div class="flex items-center gap-xs mt-xs text-amber-700 font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse">
</span>
<span class="font-semibold">Action artisan requise</span>
</div>
</div>
</div>

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-sm">
<div class="flex items-center justify-between">
<span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Acceptées</span>
<span class="p-xs rounded-lg bg-secondary-container text-on-secondary-container">
<span class="material-symbols-outlined text-lg">handshake</span>
</span>
</div>
<div>
<div class="font-display text-display text-on-surface leading-tight">${vm.count('accepted')}</div>
<div class="flex items-center gap-xs mt-xs text-tertiary font-label-sm text-label-sm">
<span class="material-symbols-outlined text-sm">swap_calls</span>
<span class="font-semibold">Échange direct actif</span>
</div>
</div>
</div>

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-sm">
<div class="flex items-center justify-between">
<span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Terminées</span>
<span class="p-xs rounded-lg bg-primary/10 text-primary">
<span class="material-symbols-outlined text-lg">task_alt</span>
</span>
</div>
<div>
<div class="font-display text-display text-primary leading-tight">${vm.count('completed')}</div>
<div class="flex items-center gap-xs mt-xs text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-sm text-primary">verified</span>
<span>Prestations achevées</span>
</div>
</div>
</div>

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-sm">
<div class="flex items-center justify-between">
<span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Annulées</span>
<span class="p-xs rounded-lg bg-surface-container-high text-secondary">
<span class="material-symbols-outlined text-lg">cancel</span>
</span>
</div>
<div>
<div class="font-display text-display text-secondary leading-tight">${vm.count('cancelled')}</div>
<div class="flex items-center gap-xs mt-xs text-secondary font-label-sm text-label-sm">
<span class="font-mono text-caption">4.9%</span>
<span>Taux d'annulation sain</span>
</div>
</div>
</div>
</div>

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col gap-md">
<div class="grid grid-cols-1 md:grid-cols-12 gap-sm items-center">

<div class="md:col-span-2 relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-secondary text-lg pointer-events-none">search</span>
<input class="w-full h-11 pl-xl pr-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm transition-all shadow-inner" id="filter-search" placeholder="Rechercher une demande (Réf PA-..., client, artisan, service)..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}">
</div>

<div class="md:col-span-2">
<div class="relative">
<select class="w-full h-11 px-sm pr-lg rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" data-value="${vm.filter ?? ''}" data-change="${vm.act(($event) => { vm.filter = vm.typed(vm.filter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Tous les statuts</option>
<option value="pending">En attente (${vm.count('pending')})</option>
<option value="accepted">Acceptée (${vm.count('accepted')})</option>
<option value="completed">Terminée (${vm.count('completed')})</option>
<option value="rejected">Refusée (${vm.count('rejected')})</option>
<option value="cancelled">Annulée (${vm.count('cancelled')})</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-3 text-secondary pointer-events-none text-base">expand_more</span>
</div>
</div>
<div class="md:col-span-2">
<div class="relative">
<select class="w-full h-11 px-sm pr-lg rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" data-value="${vm.moderationFilter ?? ''}" data-change="${vm.act(($event) => { vm.moderationFilter = vm.typed(vm.moderationFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toute validation</option>
<option value="pending">À valider (${vm.moderationCount('pending')})</option>
<option value="approved">Validées (${vm.moderationCount('approved')})</option>
<option value="rejected">Rejetées (${vm.moderationCount('rejected')})</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-3 text-secondary pointer-events-none text-base">verified</span>
</div>
</div>

<div class="md:col-span-2">
<div class="relative">
<select class="w-full h-11 px-sm pr-lg rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" data-value="${vm.serviceFilter ?? ''}" data-change="${vm.act(($event) => { vm.serviceFilter = vm.typed(vm.serviceFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les filières</option>
${vm.each(vm.serviceOptions()).map((svc, $index) => html`
<option value="${svc}">${svc}</option>
`)}
</select>
<span class="material-symbols-outlined absolute right-xs top-3 text-secondary pointer-events-none text-base">expand_more</span>
</div>
</div>

<div class="md:col-span-2">
<div class="relative">
<select class="w-full h-11 px-sm pr-lg rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" data-value="${vm.cityFilter ?? ''}" data-change="${vm.act(($event) => { vm.cityFilter = vm.typed(vm.cityFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les villes</option>
${vm.each(vm.cityOptions()).map((city, $index) => html`
<option value="${city}">${city}</option>
`)}
</select>
<span class="material-symbols-outlined absolute right-xs top-3 text-secondary pointer-events-none text-base">location_on</span>
</div>
</div>

<div class="md:col-span-2">
<div class="relative">
<select class="w-full h-11 px-sm pr-lg rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" data-value="${vm.periodFilter ?? ''}" data-change="${vm.act(($event) => { vm.periodFilter = vm.typed(vm.periodFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les dates</option>
<option value="today">Aujourd'hui</option>
<option value="7d">7 derniers jours</option>
<option value="30d">30 derniers jours</option>
<option value="month">Ce mois-ci</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-3 text-secondary pointer-events-none text-base">calendar_today</span>
</div>
</div>
</div>

<div class="flex flex-wrap items-center justify-between gap-sm pt-xs bg-surface-container-low/40 p-xs rounded-lg">
<div class="flex items-center gap-xs flex-wrap">
<span class="font-caption text-caption uppercase text-secondary font-bold tracking-wider px-xs">Filtres rapides :</span>
<button class="px-sm py-xxs rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold hover:bg-primary/20 transition-colors" type="button" data-click="${vm.act(($event) => { vm.moderationFilter='pending'; vm.onFilterChange(); })}">
          À valider
        </button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-highest transition-colors" type="button" data-click="${vm.act(($event) => { vm.filter='pending'; vm.onFilterChange(); })}">
          En attente artisan
        </button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-highest transition-colors" type="button" data-click="${vm.act(($event) => { vm.cityFilter='Cotonou'; vm.onFilterChange(); })}">
          Cotonou
        </button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-highest transition-colors" type="button" data-click="${vm.act(($event) => { vm.filter='accepted'; vm.onFilterChange(); })}">
          Acceptées
        </button>
</div>
<div class="flex items-center gap-sm">
<div class="flex items-center gap-xs text-secondary font-label-sm text-label-sm">
<span>Trier par :</span>
<select class="bg-transparent font-semibold text-on-surface focus:outline-none cursor-pointer" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="recent">Plus récentes (création)</option>
<option value="preferred">Date souhaitée la plus proche</option>
<option value="oldest">Plus anciennes</option>
</select>
</div>
<button class="flex items-center gap-xxs text-secondary hover:text-error text-caption font-semibold px-xs py-xxs transition-colors" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<span class="material-symbols-outlined text-sm">restart_alt</span>
<span>Réinitialiser</span>
</button>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">

<div class="overflow-x-auto" id="container-table-real">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low text-secondary font-caption text-caption uppercase tracking-wider select-none">
<th class="py-sm px-md font-semibold whitespace-nowrap">RÉFÉRENCE</th>
<th class="py-sm px-md font-semibold whitespace-nowrap">CLIENT</th>
<th class="py-sm px-md font-semibold whitespace-nowrap">ARTISAN</th>
<th class="py-sm px-md font-semibold min-w-[220px]">SERVICE &amp; CATÉGORIE</th>
<th class="py-sm px-md font-semibold whitespace-nowrap">DATE DEMANDE</th>
<th class="py-sm px-md font-semibold whitespace-nowrap">DATE SOUHAITÉE</th>
<th class="py-sm px-md font-semibold whitespace-nowrap">LOCALISATION</th>
<th class="py-sm px-md font-semibold whitespace-nowrap text-center">STATUT</th>
<th class="py-sm px-md font-semibold whitespace-nowrap text-right">ACTIONS</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container-high/50 font-body-sm text-body-sm text-on-surface">
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((r, $index) => html`
<tr class="hover:bg-surface-container-low/60 transition-colors group">
<td class="py-md px-md whitespace-nowrap">
<a class="font-mono font-bold text-primary hover:underline block leading-tight" href="/admin/requests/${r.id}">#${r.id}</a>
<span class="font-caption text-caption text-secondary">${vm.date(r.created_at, 'short')}</span>
</td>
<td class="py-md px-md whitespace-nowrap">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xs shrink-0">
${(r.client_name_snapshot || 'C').charAt(0)}
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">${r.client_name_snapshot || 'Client'}</span>
<span class="font-caption text-caption text-secondary font-mono">${r.client_phone_snapshot || '—'}</span>
</div>
</div>
</td>
<td class="py-md px-md whitespace-nowrap">
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">${r.artisan_profile?.display_name || '—'}</span>
</div>
</td>
<td class="py-md px-md">
<div class="flex flex-col gap-xxs">
<span class="font-label-md text-label-md text-on-surface font-medium leading-snug">${r.title}</span>
<div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-surface-container text-on-surface font-caption text-caption font-semibold">${r.service?.name || '—'}</span>
</div>
</div>
</td>
<td class="py-md px-md whitespace-nowrap">
<div class="flex flex-col">
<span class="font-medium">${r.preferred_date || '—'}</span>
<span class="font-caption text-caption text-secondary">${r.preferred_time || ''}</span>
</div>
</td>
<td class="py-md px-md whitespace-nowrap">—</td>
<td class="py-md px-md whitespace-nowrap">
<div class="flex items-center gap-xxs text-secondary">
<span class="material-symbols-outlined text-sm text-outline">place</span>
<span class="font-medium text-on-surface">${r.city}</span>
${(r.district) ? html`
<span class="text-caption text-secondary">(${r.district})</span>
` : ''}
</div>
</td>
<td class="py-md px-md whitespace-nowrap text-center">
<div class="flex flex-col items-center gap-xxs">
<span class="inline-flex items-center gap-xs px-sm py-xs rounded-full font-label-sm text-label-sm font-semibold ${vm.badgeClass(r.status)}">
<span class="w-2 h-2 rounded-full bg-current shrink-0"></span>
<span>${vm.label(r.status)}</span>
</span>
${(r.visibility === 'open') ? html`
<span class="font-caption text-caption text-secondary">${vm.moderationLabel(r.moderation_status)}</span>
` : ''}
</div>
</td>
<td class="py-md px-md whitespace-nowrap text-right">
<a class="px-sm py-xs rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold hover:bg-primary hover:text-on-primary transition-all" href="/admin/requests/${r.id}">Voir</a>
</td>
</tr>
`) : html`
<tr><td class="py-lg px-md text-center text-secondary" colspan="9">Aucune demande.</td></tr>
`}
</tbody>
</table>
</div>

<div class="hidden p-md space-y-md" id="container-table-skeleton">
<div class="animate-pulse space-y-sm">
<div class="h-10 bg-surface-container rounded-lg w-full">
</div>
<div class="h-16 bg-surface-container-low rounded-lg w-full">
</div>
<div class="h-16 bg-surface-container-low rounded-lg w-full">
</div>
<div class="h-16 bg-surface-container-low rounded-lg w-full">
</div>
<div class="h-16 bg-surface-container-low rounded-lg w-full">
</div>
</div>
</div>

<div class="hidden flex-col items-center justify-center text-center p-3xl gap-md" id="container-table-empty">
<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-secondary">
<span class="material-symbols-outlined text-display">assignment_late</span>
</div>
<div class="flex flex-col gap-xxs max-w-md">
<h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Aucune demande trouvée</h3>
<p class="font-body-md text-body-md text-secondary">
          Aucune demande ne correspond à vos filtres actuels ou la base ne contient aucune entrée pour cette recherche.
        </p>
</div>
<button class="px-md py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold hover:opacity-90 transition-opacity" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
        Réinitialiser les filtres
      </button>
</div>

<div class="flex flex-col sm:flex-row items-center justify-between gap-md p-md bg-surface-container-low/40" id="container-pagination">
<div class="flex items-center gap-md text-secondary font-label-sm text-label-sm">
<span>Affichage de <strong>${vm.pager.from(vm.requests.length)}</strong> à <strong>${vm.pager.to(vm.requests.length)}</strong> sur <strong>${vm.requests.length}</strong> demandes</span>
<div class="flex items-center gap-xs">
<span>Lignes :</span>
<select class="bg-surface-container-lowest px-xs py-xxs rounded font-semibold text-on-surface focus:outline-none cursor-pointer" data-value="${vm.pager.perPage ?? ''}" data-change="${vm.act(($event) => { vm.pager.setPerPage($event.target.value); })}">
<option value="${10}">10</option>
<option value="${25}">25</option>
<option value="${50}">50</option>
<option value="${100}">100</option>
</select>
</div>
</div>
<div class="flex items-center gap-xxs font-label-md text-label-md">
<button class="px-sm py-xs rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-colors flex items-center gap-xxs disabled:opacity-50" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">
<span class="material-symbols-outlined text-base">chevron_left</span>
<span>Précédent</span>
</button>
${vm.each(vm.pager.pages(vm.requests.length)).map((n, $index) => html`
<button class="w-8 h-8 rounded-lg flex items-center justify-center${(vm.pager.page === n) ? ' bg-primary' : ''}${(vm.pager.page === n) ? ' text-on-primary' : ''}${(vm.pager.page === n) ? ' font-bold' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
`)}
<button class="px-sm py-xs rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-colors flex items-center gap-xxs" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.requests.length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.requests.length); })}">
<span>Suivant</span>
<span class="material-symbols-outlined text-base">chevron_right</span>
</button>
</div>
</div>
</div>

<div class="p-md rounded-xl bg-surface-container-lowest flex items-start gap-md">
<div class="p-xs rounded-lg bg-secondary-container text-on-secondary-container shrink-0 mt-0.5">
<span class="material-symbols-outlined text-lg">info</span>
</div>
<div class="flex flex-col gap-xxs">
<span class="font-label-md text-label-md text-on-surface font-bold">Plateforme de mise en relation directe</span>
<p class="font-body-sm text-body-sm text-secondary leading-relaxed">
        ProcheArtisan facilite le contact qualifié entre particuliers et professionnels certifiés au Bénin. Les devis, délais précis et règlements financiers s'opèrent de gré à gré directement entre le client et l'artisan, sans intermédiaire de paiement sur la plateforme. L'administration supervise l'intégrité des mises en contact et le respect de la charte de qualité.
      </p>
</div>
</div>
</div>
</main>`;
