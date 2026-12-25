// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full">

<div class="flex flex-col md:flex-row md:items-center justify-between gap-sm mb-lg">
<div class="flex items-center gap-xs text-secondary font-label-sm text-label-sm">
<a class="hover:text-primary transition-colors" href="/admin/dashboard">GESTION DU RÉPERTOIRE PROFESSIONNEL</a>
<span class="material-symbols-outlined text-sm">chevron_right</span>
<a class="hover:text-primary transition-colors" href="/admin/artisans">Artisans</a>
<span class="material-symbols-outlined text-sm">chevron_right</span>
<span class="text-on-surface font-semibold">Suspendus</span>
</div>

<div class="flex items-center gap-xs">
<div class="flex items-center gap-xxs px-sm py-xxs rounded-full bg-surface-container text-on-surface-variant font-caption text-caption">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse">
</span>
<span class="font-medium">Zone Bénin (GMT+1)</span>
</div>
</div>
</div>

<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-md mb-lg">
<div class="flex flex-col gap-xxs">
<div class="flex items-center gap-sm flex-wrap">
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Artisans suspendus</h1>
<span class="px-sm py-xxs rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold shadow-sm" id="dynamicCountBadge">
          ${vm.items.length} artisans suspendus
        </span>
</div>
<p class="font-body-md text-body-md text-secondary max-w-3xl">
        Consultez les artisans dont le compte est actuellement suspendu, examinez les motifs documentés et gérez les réactivations administratives de manière sécurisée et tracée.
      </p>
</div>

<div class="flex items-center gap-xs self-start lg:self-auto flex-wrap">
<a class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high font-label-md text-label-md shadow-sm transition-all" href="/admin/artisans">
<span class="material-symbols-outlined text-lg">arrow_back</span>
<span>Tous les artisans</span>
</a>
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high font-label-md text-label-md shadow-sm transition-all" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<span class="material-symbols-outlined text-lg">download</span>
<span>Exporter la liste (CSV)</span>
</button>
</div>
</div>

<div class="rounded-xl bg-surface-container-low p-md mb-xl flex flex-col md:flex-row items-start gap-md shadow-sm relative overflow-hidden">
<div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-primary">
<span class="material-symbols-outlined text-xl">policy</span>
</div>
<div class="flex-1">
<div class="flex items-center gap-xs mb-xxs">
<h2 class="font-title text-title text-on-surface">Cadre de suspension administrative &amp; conformité</h2>
<span class="px-xs py-xxs rounded-full bg-surface-container-highest text-secondary font-caption text-caption uppercase tracking-wider font-semibold">Procédure interne</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
        La suspension d'un artisan intervient suite à un signalement documenté, un retard d'agrément légal (IFU/CIP), une rupture de charte qualité ou à la demande expresse de l'artisan. Elle désactive temporairement la visibilité sur l'annuaire public et bloque la réception de nouvelles demandes sans effacer l'historique d'activité ni altérer le capital de confiance accumulé.
      </p>
</div>
<div class="hidden xl:flex flex-col items-end text-right justify-center shrink-0 border-l border-outline-variant/30 pl-md">
<span class="font-caption text-caption text-secondary uppercase">Délai de réactivation moyen</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-semibold">18.4 heures</span>
<span class="font-caption text-caption text-primary">Conformité DGI / CIP</span>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md mb-lg shadow-sm flex flex-col gap-md">
<div class="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-md">
<div class="relative flex-1">
<span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-secondary text-lg pointer-events-none">search</span>
<input class="w-full h-11 pl-xl pr-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:bg-surface-container-lowest font-body-sm text-body-sm shadow-inner transition-colors" id="artisanSearchInput" placeholder="Rechercher un artisan... (nom, prénom, profession, téléphone, e-mail, ville)" type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}"/>
</div>
<div class="hidden flex items-center gap-xxs bg-surface-container-low p-xxs rounded-lg self-start lg:self-auto flex-wrap">
<button class="px-sm py-xxs rounded-lg font-label-sm text-label-sm font-semibold bg-surface-container-lowest text-on-surface shadow-sm transition-colors whitespace-nowrap" id="btnStateData">Données réelles (${vm.items.length})</button>
<button class="px-sm py-xxs rounded-lg font-label-sm text-label-sm text-secondary hover:text-on-surface transition-colors whitespace-nowrap" id="btnStateEmpty">État vide (0)</button>
<button class="px-sm py-xxs rounded-lg font-label-sm text-label-sm text-secondary hover:text-on-surface transition-colors whitespace-nowrap" id="btnStateSkeleton">Skeleton loader</button>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-sm pt-xs border-t border-outline-variant/20">
<div class="flex flex-col gap-xxs">
<label class="font-caption text-caption text-secondary uppercase font-semibold">Métier / Catégorie</label>
<div class="relative">
<select class="w-full h-9 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm appearance-none focus:outline-none focus:bg-surface-container cursor-pointer" id="filterCategory" data-value="${vm.categoryFilter ?? ''}" data-change="${vm.act(($event) => { vm.categoryFilter = vm.typed(vm.categoryFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les catégories</option>
${vm.each(vm.categoryOptions()).map((cat, $index) => html`
<option value="${cat}">${cat}</option>
`)}
</select>
<span class="material-symbols-outlined absolute right-xs top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-base">expand_more</span>
</div>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-caption text-caption text-secondary uppercase font-semibold">Commune / Ville (Bénin)</label>
<div class="relative">
<select class="w-full h-9 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm appearance-none focus:outline-none focus:bg-surface-container cursor-pointer" id="filterCity" data-value="${vm.cityFilter ?? ''}" data-change="${vm.act(($event) => { vm.cityFilter = vm.typed(vm.cityFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les villes (Bénin)</option>
${vm.each(vm.cityOptions()).map((city, $index) => html`
<option value="${city}">${city}</option>
`)}
</select>
<span class="material-symbols-outlined absolute right-xs top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-base">expand_more</span>
</div>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-caption text-caption text-secondary uppercase font-semibold">Motif de suspension</label>
<div class="relative">
<select class="w-full h-9 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm appearance-none focus:outline-none focus:bg-surface-container cursor-pointer" id="filterReason">
<option value="all">Tous les motifs</option>
<option value="ifu">Défaut de conformité légale (IFU/CIP)</option>
<option value="litige">Litiges devis non honorés</option>
<option value="reactivite">Rupture de réactivité (&gt; 72h)</option>
<option value="volontaire">Suspension volontaire</option>
<option value="abonnement">Non-renouvellement abonnement</option>
<option value="contact">Coordonnées injoignables</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-base">expand_more</span>
</div>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-caption text-caption text-secondary uppercase font-semibold">Date de suspension</label>
<div class="relative">
<select class="w-full h-9 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm appearance-none focus:outline-none focus:bg-surface-container cursor-pointer" id="filterSort" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="recent">Plus récente d'abord</option>
<option value="oldest">Plus ancienne d'abord</option>
<option value="name_asc">Nom artisan (A-Z)</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-base">expand_more</span>
</div>
</div>
<div class="flex flex-col justify-end">
<button class="h-9 px-sm rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant font-label-sm text-label-sm font-semibold flex items-center justify-center gap-xs transition-colors" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<span class="material-symbols-outlined text-base">restart_alt</span>
<span>Réinitialiser les filtres</span>
</button>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col mb-lg" id="viewContainerData">

<div class="px-md py-sm bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-xs">
<div class="flex items-center gap-sm">
<label class="inline-flex items-center gap-xs cursor-pointer">
<input class="w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer" id="selectAllCheckbox" type="checkbox" ${(vm.allOnPageSelected()) ? html`checked` : ''} data-change="${vm.act(($event) => { vm.toggleAll($event.target.checked); })}"/>
<span class="font-label-sm text-label-sm text-secondary font-medium">Tout sélectionner sur la page</span>
</label>
<span class="px-xs py-xxs rounded bg-primary-container text-on-primary-container font-caption text-caption font-semibold${(vm.selected.size === 0) ? ' hidden' : ''}" id="selectedCountBadge">
          ${vm.selected.size} sélectionné(s)
        </span>
</div>

<div class="flex items-center gap-xs text-secondary font-caption text-caption">
<span class="flex items-center gap-xxs">
<span class="w-1.5 h-1.5 rounded-full bg-secondary">
</span> ${vm.paged().length} affichés sur ${vm.filtered().length}</span>
<span>•</span>
<button class="hover:text-primary flex items-center gap-xxs transition-colors" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">
<span class="material-symbols-outlined text-sm">cached</span>
<span>Actualiser</span>
</button>
</div>
</div>

<div class="overflow-x-auto w-full">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low/70 text-secondary font-label-sm text-label-sm uppercase tracking-wider">
<th class="py-sm px-md w-12 text-center">
</th>
<th class="py-sm px-md">Artisan &amp; Identité</th>
<th class="py-sm px-md">Métier &amp; Spécialité</th>
<th class="py-sm px-md">Zone d'intervention</th>
<th class="py-sm px-md">Abonnement</th>
<th class="py-sm px-md min-w-[220px]">Motif documenté</th>
<th class="py-sm px-md">Date de suspension</th>
<th class="py-sm px-md">Statut</th>
<th class="py-sm px-md text-right">Actions</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container text-body-sm font-body-sm text-on-surface" id="artisanTableBody">
${(vm.error) ? html`
<tr><td class="py-md px-md text-error" colspan="8">${vm.error}</td></tr>
` : ''}
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((a, $index) => html`
<tr class="hover:bg-surface-container-low/60 transition-colors group">
<td class="py-md px-md text-center">
<input class="row-checkbox w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer" type="checkbox" ${(vm.isSelected(a.id)) ? html`checked` : ''} data-change="${vm.act(($event) => { vm.toggle(a.id, $event.target.checked); })}"/>
</td>
<td class="py-md px-md">
<div class="flex items-center gap-sm">
<div class="relative shrink-0">
<div class="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold shadow-sm">${vm.initialsOf(a)}</div>
<span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-secondary flex items-center justify-center text-surface-container-lowest">
<span class="material-symbols-outlined text-[10px]">pause</span>
</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-xs">
<a class="font-title text-body-md font-semibold text-on-surface group-hover:text-primary transition-colors" href="/admin/artisans/${a.id}">${a.display_name}</a>
<span class="font-caption text-caption px-xs py-xxs rounded bg-surface-container text-secondary font-mono">#ART-${a.id}</span>
</div>
<span class="text-secondary font-caption text-caption">${a.user?.email}</span>
<span class="text-secondary font-caption text-caption">${a.contact_phone || a.user?.phone || '—'}</span>
<div class="flex items-center gap-1 mt-1">
<button class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-surface-container text-on-surface disabled:opacity-40" type="button" ${(!a.photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(a.photo_url, 'Photo complète — ' + a.display_name); })}">Photo</button>
<button class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-surface-container text-on-surface disabled:opacity-40" type="button" ${(!a.cip_photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(a.cip_photo_url, 'Carte CIP — ' + a.display_name); })}">CIP</button>
</div>
</div>
</div>
</td>
<td class="py-md px-md">
<div class="flex flex-col">
<span class="font-medium text-on-surface">${a.category?.name || '—'}</span>
</div>
</td>
<td class="py-md px-md">
<div class="flex flex-col">
<span class="font-medium text-on-surface">${vm.city(a)}</span>
</div>
</td>
<td class="py-md px-md">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container text-on-surface-variant font-caption text-caption font-semibold">${vm.label(a.verification_status)}</span>
</td>
<td class="py-md px-md">
<div class="flex flex-col gap-xxs">
<span class="font-body-sm text-body-sm text-on-surface font-medium truncate max-w-xs">${a.rejection_reason || 'Compte suspendu'}</span>
</div>
</td>
<td class="py-md px-md text-right">
<div class="flex items-center justify-end gap-xs">
<a class="px-sm py-xs rounded-lg bg-surface-container-high text-on-surface font-label-sm" href="/admin/artisans/${a.id}">Voir</a>
<button class="px-sm py-xs rounded-lg bg-primary text-on-primary font-label-sm" type="button" data-click="${vm.act(($event) => { vm.restore(a); })}">Réactiver</button>
</div>
</td>
</tr>
`) : html`
<tr><td class="py-lg px-md text-center text-secondary" colspan="8">Aucun artisan suspendu.</td></tr>
`}
</tbody>
</table>
</div>

<div class="px-md py-sm bg-surface-container-low/50 flex flex-col md:flex-row items-center justify-between gap-md">
<div class="flex items-center gap-md text-secondary font-caption text-caption">
<span>Affichage de <strong>${vm.pager.from(vm.filtered().length)} à ${vm.pager.to(vm.filtered().length)}</strong> sur <strong>${vm.filtered().length}</strong> artisans suspendus</span>
<div class="flex items-center gap-xs">
<span>Lignes par page :</span>
<select class="h-8 px-xs rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border-0 focus:outline-none cursor-pointer" id="perPageSelect" data-value="${vm.pager.perPage ?? ''}" data-change="${vm.act(($event) => { vm.pager.setPerPage($event.target.value); })}">
<option value="${5}">5</option>
<option value="${10}">10</option>
<option value="${20}">20</option>
<option value="${50}">50</option>
</select>
</div>
</div>
<div class="flex items-center gap-xxs font-label-sm text-label-sm">
<button class="w-8 h-8 rounded-lg flex items-center justify-center text-secondary" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">
<span class="material-symbols-outlined text-base">chevron_left</span>
</button>
${vm.each(vm.pager.pages(vm.filtered().length)).map((n, $index) => html`
<button class="w-8 h-8 rounded-lg flex items-center justify-center${(vm.pager.page === n) ? ' bg-primary' : ''}${(vm.pager.page === n) ? ' text-on-primary' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
`)}
<button class="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.filtered().length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.filtered().length); })}">
<span class="material-symbols-outlined text-base">chevron_right</span>
</button>
</div>
</div>
</div>

<div class="hidden bg-surface-container-lowest rounded-xl p-3xl shadow-sm text-center flex-col items-center justify-center gap-md mb-lg" id="viewContainerEmpty">
<div class="w-16 h-16 rounded-full bg-primary-container/20 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-3xl">verified_user</span>
</div>
<div class="max-w-md">
<h3 class="font-headline-sm text-headline-sm text-on-surface mb-xs">Aucun artisan suspendu</h3>
<p class="font-body-md text-body-md text-secondary">
        L'ensemble des artisans du réseau respectent actuellement les conditions de conformité, d'agrément et les standards de la charte de qualité ProcheArtisan.
      </p>
</div>
<div class="flex items-center gap-xs mt-xs">
<a class="px-md py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold hover:bg-primary-container transition-all" href="/admin/artisans">
        Voir tous les artisans
      </a>
<button class="px-md py-xs rounded-lg bg-surface-container-high text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-highest transition-colors">
        Réinitialiser la simulation
      </button>
</div>
</div>

<div class="hidden bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex-col mb-lg p-md animate-pulse" id="viewContainerSkeleton">
<div class="h-8 bg-surface-container-low rounded-lg w-1/4 mb-md">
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
<div class="h-8 bg-surface-container-low rounded-lg w-1/3 mt-md self-end">
</div>
</div>

<div class="fixed inset-0 z-50 hidden flex items-center justify-center p-md bg-inverse-surface/40 backdrop-blur-sm transition-opacity" id="reactivateModal">
<div class="bg-surface-container-lowest w-full max-w-lg rounded-xl shadow-2xl overflow-hidden transform transition-transform">
<div class="p-lg pb-0 flex items-start justify-between gap-md">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary-container/20 text-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-xl">lock_open</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Réactiver cet artisan ?</h3>
<span class="font-caption text-caption text-secondary">Action administrative tracée et soumise à journalisation</span>
</div>
</div>
<button class="text-secondary hover:text-on-surface p-xxs rounded-lg transition-colors">
<span class="material-symbols-outlined text-lg">close</span>
</button>
</div>
<div class="p-lg flex flex-col gap-md">
<div class="p-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div class="flex flex-col">
<span class="font-title text-title text-on-surface" id="modalArtisanName">Brice K. Hountondji</span>
<span class="font-caption text-caption text-secondary" id="modalArtisanProfession">Électricien Bâtiment (#ART-5120)</span>
</div>
<span class="px-xs py-xxs rounded bg-surface-container text-on-surface-variant font-caption text-caption font-semibold">Prêt pour validation</span>
</div>
<p class="font-body-sm text-body-sm text-secondary leading-relaxed">Le compte de cet artisan sera de nouveau actif sur la plateforme, selon les règles de visibilité applicables. Les motifs de suspension antérieurs seront archivés dans son journal d'audit administratif.</p>
<label class="flex items-start gap-xs p-sm rounded-lg bg-surface-container-lowest border border-outline-variant/30 cursor-pointer">
<input class="mt-0.5 w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer" checked="" id="modalNotifyCheckbox" type="checkbox"/>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface">Notifier l'artisan par SMS et WhatsApp</span>
<span class="font-caption text-caption text-secondary" id="modalNotifyNumber">Transmission automatique de confirmation au (+229 97 44 20 18)</span>
</div>
</label>
<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm text-on-surface font-semibold">Note administrative de réactivation (optionnelle)</label>
<input class="w-full h-10 px-sm rounded-lg bg-surface-container-low text-on-surface text-body-sm font-body-sm focus:outline-none focus:bg-surface-container" id="modalAdminNote" placeholder="Ex: Attestation IFU vérifiée conforme auprès du guichet DGI." type="text"/>
</div>
</div>
<div class="p-md bg-surface-container-low/70 flex items-center justify-end gap-xs">
<button class="px-md py-xs rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-md text-label-md font-semibold transition-colors">Annuler</button>
<button class="px-md py-xs rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md font-semibold shadow-sm transition-all flex items-center gap-xs">
<span class="material-symbols-outlined text-base">check</span>
<span>Réactiver</span>
</button>
</div>
</div>
</div>

<div class="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface-container-lowest shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col justify-between overflow-y-auto" id="suspensionDrawer">

<div class="p-lg border-b border-outline-variant/30 flex items-start justify-between">
<div class="flex flex-col">
<div class="flex items-center gap-xs mb-xxs">
<span class="px-xs py-xxs rounded bg-surface-container text-secondary font-caption text-caption uppercase tracking-wider font-semibold">Dossier de suspension</span>
<span class="font-mono font-bold text-on-surface text-label-md" id="drawerRef">#SUSP-9482</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface leading-tight" id="drawerName">Brice K. Hountondji</h3>
<span class="font-caption text-caption text-secondary" id="drawerArtisanRef">Identifiant Pro #ART-5120</span>
</div>
<button class="p-xxs rounded-lg text-secondary hover:text-on-surface transition-colors">
<span class="material-symbols-outlined text-xl">close</span>
</button>
</div>

<div class="p-lg flex-1 flex flex-col gap-lg overflow-y-auto">

<div class="grid grid-cols-2 gap-sm bg-surface-container-low p-sm rounded-xl">
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary">Date &amp; Heure</span>
<span class="font-label-sm text-label-sm text-on-surface font-semibold" id="drawerDate">12 sept. 2026 à 14h35</span>
</div>
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary">Agent instructeur</span>
<span class="font-label-sm text-label-sm text-on-surface font-semibold" id="drawerAgent">Marc Houessou</span>
</div>
<div class="col-span-2 flex flex-col pt-xxs border-t border-outline-variant/20">
<span class="font-caption text-caption text-secondary">Catégorie d'infraction</span>
<span class="font-label-sm text-label-sm text-on-surface font-semibold" id="drawerCategory">Défaut de conformité légale (Attestation DGI)</span>
</div>
</div>

<div class="flex flex-col gap-xs">
<h4 class="font-label-md text-label-md text-on-surface font-semibold flex items-center gap-xxs">
<span class="material-symbols-outlined text-base text-primary">description</span>
<span>Constat administratif documenté</span>
</h4>
<div class="p-sm rounded-lg bg-surface-container text-body-sm font-body-sm text-on-surface-variant leading-relaxed">
<p id="drawerDescription">
            L'attestation d'immatriculation fiscale unique (IFU) téléversée est arrivée à expiration le 31 août 2026. Deux relances par e-mail et notification sans réponse sous 10 jours. L'artisan a désormais transmis sa nouvelle attestation valide le 14 sept. 2026, vérifiée conforme.
          </p>
</div>
</div>

<div class="flex flex-col gap-xs">
<h4 class="font-label-md text-label-md text-on-surface font-semibold flex items-center gap-xxs">
<span class="material-symbols-outlined text-base text-primary">attach_file</span>
<span>Pièces justificatives &amp; Historique</span>
</h4>
<div class="flex items-center justify-between p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary text-xl">picture_as_pdf</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface font-semibold truncate max-w-[200px]" id="drawerFileName">Attestation_IFU_Sept2026_valide.pdf</span>
<span class="font-caption text-caption text-secondary">Téléversé il y a 2 jours • 842 Ko</span>
</div>
</div>
<button class="p-xxs rounded hover:bg-surface-container-high text-primary transition-colors">
<span class="material-symbols-outlined text-lg">download</span>
</button>
</div>
</div>

<div class="flex flex-col gap-xs">
<h4 class="font-caption text-caption uppercase text-secondary font-semibold tracking-wider">Journal d'audit de suspension</h4>
<div class="border-l-2 border-surface-container pl-sm space-y-sm text-caption font-caption text-secondary">
<div>
<span class="font-semibold text-on-surface block">14 sept. 2026 • 08:30</span>
            Document de conformité reçu via portail artisan.
          </div>
<div>
<span class="font-semibold text-on-surface block">12 sept. 2026 • 14:35</span>
            Suspension validée par Marc Houessou suite à expiration du délai de grâce.
          </div>
<div>
<span class="font-semibold text-on-surface block">02 sept. 2026 • 09:12</span>
            Relance d'alerte automatique envoyée par SMS et e-mail.
          </div>
</div>
</div>
</div>

<div class="p-md bg-surface-container-low/70 border-t border-outline-variant/30 flex items-center gap-xs">
<a class="flex-1 py-xs px-sm rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-sm text-label-sm font-semibold text-center transition-colors" href="#">
        Ouvrir le dossier complet
      </a>
<button class="flex-1 py-xs px-sm rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-sm text-label-sm font-semibold text-center shadow-sm transition-all flex items-center justify-center gap-xxs">
<span class="material-symbols-outlined text-base">lock_open</span>
<span>Réactiver</span>
</button>
</div>
</div>

<div class="fixed inset-0 z-40 bg-inverse-surface/30 backdrop-blur-xs hidden transition-opacity" id="drawerBackdrop">
</div>

<div class="fixed bottom-lg right-lg z-50 hidden bg-inverse-surface text-inverse-on-surface px-md py-sm rounded-xl shadow-2xl flex items-center gap-sm transform translate-y-4 transition-transform" id="toastNotification">
<span class="material-symbols-outlined text-primary-fixed-dim text-xl" id="toastIcon">check_circle</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md font-semibold" id="toastTitle">Compte réactivé avec succès</span>
<span class="font-caption text-caption opacity-80" id="toastMessage">L'artisan est de nouveau en ligne sur la plateforme.</span>
</div>
<button class="ml-xs opacity-60 hover:opacity-100 transition-opacity">
<span class="material-symbols-outlined text-base">close</span>
</button>
</div>
${(vm.previewUrl) ? html`
<div class="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4" data-click="${vm.act(($event) => { vm.closePreview(); })}">
<div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden" data-click="${vm.act(($event) => { $event.stopPropagation(); })}">
<div class="flex items-center justify-between px-4 py-3 border-b border-slate-200">
<h3 class="text-sm font-bold text-dark-900">${vm.previewTitle}</h3>
<button class="p-1.5 rounded hover:bg-slate-100 text-slate-500" type="button" data-click="${vm.act(($event) => { vm.closePreview(); })}">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<img class="w-full max-h-[75vh] object-contain bg-slate-50" src="${vm.url(vm.previewUrl)}" alt="${vm.previewTitle}"/>
</div>
</div>
` : ''}
</div>
</main>`;
