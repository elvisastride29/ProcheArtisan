// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full gap-lg">

<div class="fixed top-20 right-8 z-50 transform translate-y-[-20px] opacity-0 pointer-events-none transition-all duration-300 flex items-center gap-sm px-md py-sm bg-inverse-surface text-inverse-on-surface rounded-lg shadow-xl" id="toastNotification">
<span class="material-symbols-outlined text-primary-fixed text-lg" id="toastIcon">check_circle</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md" id="toastTitle">Notification système</span>
<span class="font-caption text-caption text-surface-container" id="toastDesc">Profil mis à jour avec succès.</span>
</div>
<button class="ml-xs text-surface-container hover:text-surface-bright">
<span class="material-symbols-outlined text-sm">close</span>
</button>
</div>

<div class="flex flex-col gap-xs">
<div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary">
<span>GESTION DU RÉPERTOIRE PROFESSIONNEL</span>
<span>/</span>
<a class="hover:text-primary transition-colors" href="#">Artisans</a>
<span>/</span>
<span class="text-primary font-semibold">En attente</span>
</div>
<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-md mt-xxs">
<div class="flex flex-col">
<div class="flex items-center gap-sm flex-wrap">
<h1 class="font-headline-md text-headline-md text-on-surface">Artisans en attente</h1>
<span class="inline-flex items-center gap-xxs px-sm py-xxs rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold shadow-sm">
<span class="w-2 h-2 rounded-full bg-tertiary animate-ping">
</span>
<span id="pendingCountBadge">${vm.items.length} artisans en attente</span>
</span>
</div>
<p class="font-body-md text-body-md text-secondary mt-xxs">Examinez les profils des artisans avant leur validation et publication sur l'annuaire public.</p>
</div>
<div class="flex items-center gap-sm self-start md:self-auto flex-wrap">
<a class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container-high transition-colors font-label-md text-label-md" href="/admin/artisans">
<span class="material-symbols-outlined text-lg">view_list</span>
<span>Tous les artisans</span>
</a>
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-high text-on-surface shadow-sm hover:bg-surface-dim transition-colors font-label-md text-label-md" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<span class="material-symbols-outlined text-lg">download</span>
<span>Exporter la sélection (CSV)</span>
</button>
</div>
</div>
</div>

<div class="flex items-start gap-md p-md rounded-xl bg-surface-container-low shadow-sm">
<div class="p-xs rounded-lg bg-surface-container-highest text-primary flex-shrink-0">
<span class="material-symbols-outlined text-xl">verified_user</span>
</div>
<div class="flex flex-col gap-xxs">
<div class="font-label-md text-label-md text-on-surface font-semibold">
        Vérifiez les informations du profil avant de valider un artisan.
      </div>
<p class="font-body-sm text-body-sm text-secondary leading-relaxed">
        La validation permet d’identifier les artisans dont le profil a été contrôlé par ProcheArtisan (coordonnées, identification légale IFU/CIP, atelier). Elle atteste de l'examen formel sans constituer un diplôme d'État ni un blanc-seing technique absolu.
      </p>
</div>
</div>

<div class="flex flex-col p-md rounded-xl bg-surface-container-lowest shadow-sm gap-md">
<div class="flex flex-col md:flex-row md:items-center justify-between gap-md">
<div class="relative flex-1 min-w-0">
<span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-lg">search</span>
<input class="w-full h-11 pl-xl pr-xl rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm transition-all shadow-inner" id="searchInput" placeholder="Rechercher un artisan... (nom, prénom, profession, téléphone, e-mail, ville)" type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}">
<div class="absolute right-sm top-1/2 -translate-y-1/2 opacity-0 transition-opacity" id="debounceIndicator">
<span class="material-symbols-outlined text-secondary animate-spin text-sm">sync</span>
</div>
</div>
<div class="hidden flex flex-wrap items-center gap-xs flex-shrink-0">
<button class="px-sm py-xs rounded-lg bg-primary text-on-primary font-label-sm text-label-sm shadow-sm transition-colors flex items-center gap-xxs whitespace-nowrap" id="btnViewTable">
<span class="material-symbols-outlined text-sm">table_rows</span>
<span>Données réelles (${vm.items.length})</span>
</button>
<button class="px-sm py-xs rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-high transition-colors flex items-center gap-xxs whitespace-nowrap" id="btnViewEmpty">
<span class="material-symbols-outlined text-sm">inventory_2</span>
<span>État vide</span>
</button>
<button class="px-sm py-xs rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-high transition-colors flex items-center gap-xxs whitespace-nowrap" id="btnViewLoading">
<span class="material-symbols-outlined text-sm">hourglass_empty</span>
<span>Skeleton</span>
</button>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-sm pt-xs">
<div class="flex flex-col gap-xxs">
<label class="font-caption text-caption text-secondary uppercase font-semibold">Catégorie</label>
<select class="h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary" data-value="${vm.categoryFilter ?? ''}" data-change="${vm.act(($event) => { vm.categoryFilter = vm.typed(vm.categoryFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les catégories</option>
${vm.each(vm.categoryOptions()).map((cat, $index) => html`
<option value="${cat}">${cat}</option>
`)}
</select>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-caption text-caption text-secondary uppercase font-semibold">Ville / Commune</label>
<select class="h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary" data-value="${vm.cityFilter ?? ''}" data-change="${vm.act(($event) => { vm.cityFilter = vm.typed(vm.cityFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Toutes les villes (Bénin)</option>
${vm.each(vm.cityOptions()).map((city, $index) => html`
<option value="${city}">${city}</option>
`)}
</select>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-caption text-caption text-secondary uppercase font-semibold">Date d'inscription</label>
<select class="h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="recent">Plus récents d'abord</option>
<option value="oldest">Plus anciens d'abord</option>
<option value="name_asc">Nom (A-Z)</option>
</select>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-caption text-caption text-secondary uppercase font-semibold">Complétude du profil</label>
<select class="h-10 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary" data-value="${vm.completenessFilter ?? ''}" data-change="${vm.act(($event) => { vm.completenessFilter = vm.typed(vm.completenessFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Tous les statuts</option>
<option value="complet">Profil complet</option>
<option value="incomplet">Profil incomplet</option>
</select>
</div>
</div>
</div>

<div class="w-full relative">

<div class="w-full overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm" id="viewTable">
<div class="overflow-x-auto">
<table class="w-full text-left font-body-sm text-body-sm">
<thead>
<tr class="bg-surface-container text-on-surface-variant uppercase font-caption text-caption tracking-wider">
<th class="py-sm px-md font-semibold whitespace-nowrap">Artisan</th>
<th class="py-sm px-md font-semibold whitespace-nowrap">Profession &amp; Spécialité</th>
<th class="py-sm px-md font-semibold whitespace-nowrap">Zone d'intervention</th>
<th class="py-sm px-md font-semibold whitespace-nowrap min-w-[170px]">Complétude</th>
<th class="py-sm px-md font-semibold whitespace-nowrap">Inscription</th>
<th class="py-sm px-md font-semibold whitespace-nowrap min-w-[130px]">Statut</th>
<th class="py-sm px-md font-semibold text-right whitespace-nowrap">Actions de décision</th>
</tr>
</thead>
<tbody class="divide-y-0" id="artisansTableBody">
${(vm.error) ? html`
<tr><td class="py-md px-md text-error" colspan="7">${vm.error}</td></tr>
` : ''}
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((a, $index) => html`
<tr class="hover:bg-surface-container-low transition-colors bg-surface-container-lowest group">
<td class="py-md px-md">
<div class="flex items-center gap-sm">
<div class="relative shrink-0">
${(a.photo_url) ? html`
<img class="w-11 h-11 rounded-lg object-cover shadow-sm" alt="${a.display_name}" src="${vm.url(a.photo_url)}"/>
` : html`
<div class="w-11 h-11 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center font-title text-title font-bold shadow-sm">
${vm.initialsOf(a)}
</div>
`}
<span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white${(vm.isOnline(a)) ? ' bg-emerald-500' : ''}${(!vm.isOnline(a)) ? ' bg-slate-300' : ''}" title="${vm.presenceLabel(a)}"></span>
</div>
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-semibold">${a.display_name}</span>
<span class="px-xxs py-0 rounded bg-surface-container font-caption text-caption text-secondary">#ART-${a.id}</span>
</div>
<span class="font-caption text-caption text-secondary truncate">${a.user?.email}</span>
<span class="font-caption text-caption text-on-surface-variant font-mono">${a.contact_phone || a.user?.phone || '—'}</span>
<div class="flex items-center gap-1 mt-1">
<button class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-surface-container text-on-surface disabled:opacity-40" type="button" ${(!a.photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(a.photo_url, 'Photo complète — ' + a.display_name); })}">Photo</button>
<button class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-surface-container text-on-surface disabled:opacity-40" type="button" ${(!a.cip_photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(a.cip_photo_url, 'Carte CIP — ' + a.display_name); })}">CIP</button>
</div>
</div>
</div>
</td>
<td class="py-md px-md">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface">${a.category?.name || '—'}</span>
</div>
</td>
<td class="py-md px-md">
<div class="flex items-center gap-xxs text-on-surface-variant">
<span class="material-symbols-outlined text-sm text-secondary">location_on</span>
<span>${vm.city(a)}</span>
</div>
</td>
<td class="py-md px-md">
<span class="inline-flex flex-row items-center gap-1.5 px-2.5 py-1 rounded-full font-caption text-caption font-semibold whitespace-nowrap shadow-sm${(a.completeness.is_ready_for_validation) ? ' bg-primary-container' : ''}${(a.completeness.is_ready_for_validation) ? ' text-on-primary-container' : ''}${(!a.completeness.is_ready_for_validation) ? ' bg-amber-100' : ''}${(!a.completeness.is_ready_for_validation) ? ' text-amber-900' : ''}">
<span class="material-symbols-outlined text-xs">${a.completeness.is_ready_for_validation ? 'check' : 'hourglass_top'}</span>
<span>${a.completeness.is_ready_for_validation ? 'Profil complet' : 'Dossier incomplet'}</span>
</span>
</td>
<td class="py-md px-md text-secondary font-caption text-caption">
${vm.date(a.created_at, 'dd MMM yyyy')}
</td>
<td class="py-md px-md">
<span class="inline-flex flex-row items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-caption text-caption font-semibold whitespace-nowrap">
<span class="w-1.5 h-1.5 rounded-full bg-error flex-shrink-0"></span>
<span>${vm.label(a.verification_status)}</span>
</span>
</td>
<td class="py-md px-md text-right">
<div class="flex items-center justify-end gap-xs">
<a class="px-sm py-xs rounded-lg bg-surface-container-high text-on-surface font-label-sm text-label-sm hover:bg-surface-dim transition-colors inline-flex items-center gap-1 whitespace-nowrap flex-shrink-0" href="/admin/artisans/${a.id}">
<span class="material-symbols-outlined text-sm">visibility</span>
<span>Examiner</span>
</a>
<button class="px-sm py-xs rounded-lg bg-primary text-on-primary font-label-sm text-label-sm hover:bg-primary-container transition-colors inline-flex items-center gap-1 whitespace-nowrap flex-shrink-0" type="button" data-click="${vm.act(($event) => { vm.verify(a); })}">
<span class="material-symbols-outlined text-sm">check_circle</span>
<span>Valider</span>
</button>
<button class="px-sm py-xs rounded-lg bg-error-container text-on-error-container font-label-sm text-label-sm hover:bg-error hover:text-on-error transition-colors inline-flex items-center gap-1 whitespace-nowrap flex-shrink-0" type="button" data-click="${vm.act(($event) => { vm.reject(a); })}">
<span class="material-symbols-outlined text-sm">cancel</span>
<span>Refuser</span>
</button>
</div>
</td>
</tr>
`) : html`
<tr><td class="py-lg px-md text-center text-secondary" colspan="7">Aucun artisan en attente.</td></tr>
`}
</tbody>
</table>
</div>

<div class="flex items-center justify-between px-md py-sm bg-surface-container-low">
<span class="font-caption text-caption text-secondary">
          Affichage de <span class="font-bold text-on-surface">${vm.pager.from(vm.filtered().length)} à ${vm.pager.to(vm.filtered().length)}</span> sur <span class="font-bold text-on-surface" id="totalCountFooter">${vm.filtered().length}</span> demandes en attente
        </span>
<div class="flex items-center gap-xs">
<button class="px-sm py-xs rounded-lg bg-surface-container-lowest text-secondary font-label-sm text-label-sm" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">Précédent</button>
${vm.each(vm.pager.pages(vm.filtered().length)).map((n, $index) => html`
<button class="px-sm py-xs rounded-lg font-label-sm text-label-sm${(vm.pager.page === n) ? ' bg-primary' : ''}${(vm.pager.page === n) ? ' text-on-primary' : ''}${(vm.pager.page !== n) ? ' bg-surface-container-lowest' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
`)}
<button class="px-sm py-xs rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high font-label-sm text-label-sm transition-colors" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.filtered().length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.filtered().length); })}">Suivant</button>
</div>
</div>
</div>

<div class="hidden flex-col items-center justify-center p-3xl rounded-xl bg-surface-container-lowest text-center shadow-sm" id="viewEmpty">
<div class="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-md">
<span class="material-symbols-outlined text-3xl">task_alt</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface font-semibold">Aucun artisan en attente</h3>
<p class="font-body-md text-body-md text-secondary max-w-md mt-xs">
        Tous les profils d'artisans soumis ont été traités pour le moment. Dès qu'un nouvel artisan s'inscrit au Bénin, sa demande apparaîtra ici.
      </p>
<button class="mt-lg px-md py-sm rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-surface-dim transition-colors">
        Revenir à la liste de démonstration
      </button>
</div>

<div class="hidden flex-col rounded-xl bg-surface-container-lowest p-md shadow-sm gap-md" id="viewLoading">
<div class="flex items-center justify-between pb-sm">
<div class="w-48 h-5 bg-surface-container-highest rounded animate-pulse">
</div>
<div class="w-32 h-5 bg-surface-container-highest rounded animate-pulse">
</div>
</div>
<div class="space-y-sm">
<div class="w-full h-16 bg-surface-container-low rounded-lg animate-pulse">
</div>
<div class="w-full h-16 bg-surface-container-low rounded-lg animate-pulse">
</div>
<div class="w-full h-16 bg-surface-container-low rounded-lg animate-pulse">
</div>
<div class="w-full h-16 bg-surface-container-low rounded-lg animate-pulse">
</div>
</div>
</div>
</div>

<div class="hidden fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm z-50 opacity-0 pointer-events-none transition-opacity duration-300" id="drawerOverlay">
<div class="fixed top-0 right-0 h-screen w-full max-w-xl bg-surface-container-lowest shadow-2xl z-50 transform translate-x-full transition-transform duration-300 flex flex-col justify-between overflow-y-auto" id="drawerPanel">

<div class="p-lg bg-surface-container-low flex items-start justify-between">
<div class="flex items-center gap-md">
<div class="w-14 h-14 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-sm">
<span id="drawerAvatar">SK</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-xs">
<h2 class="font-headline-sm text-headline-sm text-on-surface font-bold" id="drawerName">Sèdjro Kossou</h2>
<span class="px-xs py-xxs rounded bg-surface-container font-caption text-caption text-secondary font-mono" id="drawerBadgeId">#ART-9042</span>
</div>
<span class="font-body-sm text-body-sm text-primary font-medium" id="drawerTrade">Électricien Bâtiment &amp; Solaire</span>
<div class="flex items-center gap-xxs text-secondary font-caption text-caption mt-xxs">
<span class="material-symbols-outlined text-xs">location_on</span>
<span id="drawerLocation">Haie Vive, Cotonou</span>
</div>
</div>
</div>
<button class="p-xs rounded-lg text-secondary hover:bg-surface-container-highest hover:text-on-surface transition-colors">
<span class="material-symbols-outlined text-xl">close</span>
</button>
</div>

<div class="p-lg flex flex-col gap-lg flex-1">

<div class="flex items-center gap-sm p-sm rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
<span class="material-symbols-outlined text-tertiary text-lg">info</span>
<span>Dossier complet en attente de décision finale par la modération.</span>
</div>

<div class="flex flex-col gap-xs">
<span class="font-caption text-caption uppercase text-secondary font-semibold tracking-wider">Coordonnées professionnelles</span>
<div class="grid grid-cols-2 gap-sm">
<div class="p-sm rounded-lg bg-surface-container-low flex flex-col">
<span class="font-caption text-caption text-secondary">Téléphone direct</span>
<span class="font-label-md text-label-md text-on-surface font-mono" id="drawerPhone">+229 97 45 12 80</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex flex-col">
<span class="font-caption text-caption text-secondary">E-mail</span>
<span class="font-label-md text-label-md text-on-surface truncate" id="drawerEmail">sedjro.kossou&#64;artisan.bj</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex flex-col">
<span class="font-caption text-caption text-secondary">Expérience déclarée</span>
<span class="font-label-md text-label-md text-on-surface font-semibold" id="drawerExp">10 ans</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex flex-col">
<span class="font-caption text-caption text-secondary">Statut vérification</span>
<span class="font-label-md text-label-md text-primary font-semibold flex items-center gap-xxs">
<span class="material-symbols-outlined text-sm">verified</span>
                Pièces jointes
              </span>
</div>
</div>
</div>

<div class="flex flex-col gap-xs">
<span class="font-caption text-caption uppercase text-secondary font-semibold tracking-wider">Identifiants légaux &amp; Déclarations</span>
<div class="p-sm rounded-lg bg-surface-container-low flex items-start gap-sm">
<span class="material-symbols-outlined text-primary text-xl mt-xxs">badge</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface">CIP (Certificat d'Identification Personnelle) &amp; IFU</span>
<span class="font-body-sm text-body-sm text-secondary font-mono mt-xxs" id="drawerLegal">CIP n° 004928190 / IFU 0201938491024</span>
<span class="inline-flex items-center gap-xxs text-primary font-caption text-caption mt-xs font-semibold cursor-pointer hover:underline">
<span class="material-symbols-outlined text-xs">file_download</span>
                Télécharger le document PDF justificatif
              </span>
</div>
</div>
</div>

<div class="flex flex-col gap-xs">
<div class="flex items-center justify-between">
<span class="font-caption text-caption uppercase text-secondary font-semibold tracking-wider">Services déclarés (3)</span>
<span class="font-caption text-caption text-primary">Tarification horaire / forfait</span>
</div>
<div class="flex flex-col gap-xs">
<div class="p-sm rounded-lg bg-surface-container-low flex items-center justify-between font-body-sm text-body-sm">
<span class="text-on-surface font-medium">Installation &amp; Câblage Coffret Électrique</span>
<span class="font-label-md text-label-md text-secondary font-mono">15 000 - 35 000 FCFA</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex items-center justify-between font-body-sm text-body-sm">
<span class="text-on-surface font-medium">Diagnostic &amp; Recherche de Panne Court-circuit</span>
<span class="font-label-md text-label-md text-secondary font-mono">10 000 FCFA</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex items-center justify-between font-body-sm text-body-sm">
<span class="text-on-surface font-medium">Pose &amp; Raccordement Système Solaire Photovoltaïque</span>
<span class="font-label-md text-label-md text-secondary font-mono">Sur devis</span>
</div>
</div>
</div>

<div class="flex flex-col gap-xs">
<span class="font-caption text-caption uppercase text-secondary font-semibold tracking-wider">Galerie de réalisations (2 chantiers)</span>
<div class="grid grid-cols-2 gap-sm">
<div class="relative rounded-lg overflow-hidden h-28 bg-surface-container">
<img class="w-full h-full object-cover" data-alt="Chantier d'installation d'armoire électrique industrielle moderne et rangée avec câbles soignés dans un bâtiment à Cotonou Bénin, éclairage clair, photographie professionnelle." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1loRyWComdCWKXwoh3vS_esuCJujJ55jq0v5j_rD6_WTQYCIEOCeAqIgj7jNmy1agjQqzu-Xv5gbqAOa4Hr1kgBKbLOjmuDWsmy6KJvFYEYl3ltP1h-BEtSSkQRpk8fej5dgyi6mptyd0T-NAXq47YnsoQXb5zOFHAmSnnjI0BSRHCRWsQLEeVlbdfCRsNlwbf9Os7zFYhY8zAcjUCqYrsaCbI3JBSfgA-Ep7GP6eXSKkezIb1wH4">
<div class="absolute bottom-0 inset-x-0 p-xs bg-gradient-to-t from-inverse-surface/80 to-transparent text-inverse-on-surface font-caption text-caption truncate">
                Tableau général Haie Vive
              </div>
</div>
<div class="relative rounded-lg overflow-hidden h-28 bg-surface-container">
<img class="w-full h-full object-cover" data-alt="Panneaux solaires photovoltaïques installés sur un toit en tuiles sous le soleil tropical de Cotonou, finition impeccable et fixation sécurisée, vue rapprochée." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB13Mdr0mnCDC11jnIgqOdx67ypLQ0FOV398dCFgI7ue5pe_vbsS6Vo8WSwS-VyWoqRuL5yjPb6hfJqmgS5ZytK3V5l-zdxcUwNj_x31YKAoBoje6Ekipe4sb2k-5qevDc6NvehqLWhCr3fp5DtzTwKPeI9zo8EE1jCUVcVSUQJWbzNVH1jUSgHhPixzxF-6Gr7d34rS5KAZ4BmrYf-dZLP6qrPLyDH9K7d93tn3DxegCUM57F5shPc">
<div class="absolute bottom-0 inset-x-0 p-xs bg-gradient-to-t from-inverse-surface/80 to-transparent text-inverse-on-surface font-caption text-caption truncate">
                Centrale hybride Cadjehoun
              </div>
</div>
</div>
</div>
</div>

<div class="p-lg bg-surface-container-low flex flex-col gap-sm">
<div class="flex items-center gap-sm">
<button class="flex-1 h-11 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors flex items-center justify-center gap-xs shadow-sm">
<span class="material-symbols-outlined text-lg">verified</span>
<span>Valider l'artisan</span>
</button>
<button class="h-11 px-md rounded-lg bg-error-container text-on-error-container font-label-md text-label-md hover:bg-error hover:text-on-error transition-colors flex items-center justify-center gap-xs">
<span class="material-symbols-outlined text-lg">close</span>
<span>Refuser</span>
</button>
</div>
<a class="w-full py-xs text-center font-label-sm text-label-sm text-secondary hover:text-on-surface transition-colors flex items-center justify-center gap-xxs" href="#">
<span>Ouvrir la fiche complète détaillée</span>
<span class="material-symbols-outlined text-sm">open_in_new</span>
</a>
</div>
</div>
</div>

<div class="fixed inset-0 bg-inverse-surface/50 backdrop-blur-sm z-50 flex items-center justify-center opacity-0 pointer-events-none transition-all duration-200" id="modalValidate">
<div class="w-full max-w-md bg-surface-container-lowest rounded-2xl p-xl shadow-2xl flex flex-col gap-md m-md transform scale-95 transition-transform">
<div class="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center">
<span class="material-symbols-outlined text-2xl">verified_user</span>
</div>
<div class="flex flex-col">
<h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Valider cet artisan ?</h3>
<p class="font-body-md text-body-md text-secondary mt-xs">
          Vous êtes sur le point de valider le profil de <strong class="text-on-surface" id="modalValidateArtisanName">l'artisan</strong> (<span id="modalValidateArtisanId">
</span>). Une fois validé, cet artisan pourra apparaître comme professionnel vérifié sur ProcheArtisan et recevoir des devis des particuliers.
        </p>
</div>
<div class="flex items-center justify-end gap-sm pt-xs">
<button class="px-md py-sm rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-dim font-label-md text-label-md transition-colors">
          Annuler
        </button>
<button class="px-md py-sm rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md shadow-sm transition-colors flex items-center gap-xxs">
<span class="material-symbols-outlined text-lg">check</span>
<span>Valider l'artisan</span>
</button>
</div>
</div>
</div>

<div class="fixed inset-0 bg-inverse-surface/50 backdrop-blur-sm z-50 flex items-center justify-center opacity-0 pointer-events-none transition-all duration-200" id="modalReject">
<div class="w-full max-w-md bg-surface-container-lowest rounded-2xl p-xl shadow-2xl flex flex-col gap-md m-md transform scale-95 transition-transform">
<div class="w-12 h-12 rounded-xl bg-error-container text-on-error-container flex items-center justify-center">
<span class="material-symbols-outlined text-2xl">block</span>
</div>
<div class="flex flex-col">
<h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Refuser cet artisan ?</h3>
<p class="font-body-md text-body-md text-secondary mt-xs">
          Indiquez la raison du refus pour <strong class="text-on-surface" id="modalRejectArtisanName">l'artisan</strong> afin de lui permettre de corriger son dossier ou d'assurer un suivi administratif approprié.
        </p>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm text-on-surface font-semibold">Motif du refus <span class="text-error">*</span>
</label>
<textarea class="w-full p-sm rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-error font-body-sm text-body-sm resize-none" id="rejectReasonInput" placeholder="Expliquez brièvement la raison... (ex: Pièce d'identité CIP illisible, numéro IFU non conforme, zone d'intervention imprécise)" rows="3">
</textarea>
</div>
<div class="flex items-center justify-end gap-sm pt-xs">
<button class="px-md py-sm rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-dim font-label-md text-label-md transition-colors">
          Annuler
        </button>
<button class="px-md py-sm rounded-lg bg-error text-on-error hover:bg-on-error-container font-label-md text-label-md shadow-sm transition-colors flex items-center gap-xxs">
<span class="material-symbols-outlined text-lg">close</span>
<span>Refuser la demande</span>
</button>
</div>
</div>
</div>
<div class="hidden"></div>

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
</main>`;
