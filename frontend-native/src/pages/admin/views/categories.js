// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full">

<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-xs mb-md">
<div class="flex items-center gap-xs text-secondary font-label-sm text-label-sm">
<span class="hover:text-on-surface cursor-pointer">GESTION DU CATALOGUE</span>
<span class="material-symbols-outlined text-sm text-outline-variant">chevron_right</span>
<span class="text-primary font-bold">CATÉGORIES</span>
</div>
<div class="flex items-center gap-xs text-secondary font-caption text-caption">
<span class="material-symbols-outlined text-sm text-primary">verified</span>
<span>Base nationale des métiers BTP &amp; Services — République du Bénin</span>
</div>
</div>

<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-md pb-lg">
<div>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Catégories de métiers</h1>
<p class="font-body-md text-body-md text-secondary mt-xxs">
        Gérez les filières professionnelles et métiers référencés sur ProcheArtisan Bénin.
      </p>
</div>
<div class="flex items-center gap-sm shrink-0">
<button class="h-10 px-md rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors shadow-sm flex items-center gap-xs" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<span class="material-symbols-outlined text-lg">download</span>
<span>Exporter CSV</span>
</button>
<button class="h-10 px-md rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md hover:bg-primary hover:text-white transition-all shadow-sm flex items-center gap-xs" type="button" data-click="${vm.act(($event) => { vm.showForm = true; })}">
<span class="material-symbols-outlined text-lg">add</span>
<span>Ajouter une catégorie</span>
</button>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-md mb-lg">

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-caption text-caption text-secondary uppercase font-semibold tracking-wider">Total catégories</span>
<div class="w-8 h-8 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span class="material-symbols-outlined text-lg">category</span>
</div>
</div>
<div class="mt-sm">
<div class="font-headline-lg text-headline-lg text-on-surface">${vm.items.length}</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Toutes filières professionnelles</p>
</div>
</div>

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-caption text-caption text-primary uppercase font-semibold tracking-wider">Catégories actives</span>
<div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">check_circle</span>
</div>
</div>
<div class="mt-sm">
<div class="font-headline-lg text-headline-lg text-primary">${vm.activeCount()}</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Publiées sur l'annuaire public</p>
</div>
</div>

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-caption text-caption text-secondary uppercase font-semibold tracking-wider">Catégories inactives</span>
<div class="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
<span class="material-symbols-outlined text-lg">pause_circle</span>
</div>
</div>
<div class="mt-sm">
<div class="font-headline-lg text-headline-lg text-on-surface">${vm.inactiveCount()}</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Masquées des recherches publiques</p>
</div>
</div>

<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-caption text-caption text-tertiary uppercase font-semibold tracking-wider">Services associés</span>
<div class="w-8 h-8 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
<span class="material-symbols-outlined text-lg">handyman</span>
</div>
</div>
<div class="mt-sm">
<div class="font-headline-lg text-headline-lg text-tertiary">148</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Prestations détaillées au catalogue</p>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">

<div class="px-lg pt-md bg-surface-container-low/50 flex flex-wrap items-center justify-between gap-sm">
<div class="hidden flex items-center gap-xs">
<button class="px-md py-xs font-label-md text-label-md rounded-t-lg bg-surface-container-lowest text-primary font-bold shadow-sm flex items-center gap-xs" id="tab-real">
<span>Données réelles</span>
<span class="px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption">${vm.items.length}</span>
</button>
<button class="px-md py-xs font-label-md text-label-md rounded-t-lg text-secondary hover:text-on-surface hover:bg-surface-container-high transition-colors flex items-center gap-xs" id="tab-empty">
<span>État vide</span>
<span class="px-xs py-xxs rounded-full bg-surface-container-highest text-secondary font-caption text-caption">0</span>
</button>
<button class="px-md py-xs font-label-md text-label-md rounded-t-lg text-secondary hover:text-on-surface hover:bg-surface-container-high transition-colors flex items-center gap-xs" id="tab-skeleton">
<span class="material-symbols-outlined text-sm">hourglass_empty</span>
<span>Skeleton Loader</span>
</button>
</div>
<div class="text-secondary font-caption text-caption pb-xs hidden sm:block">
        Dernière synchronisation serveur : aujourd'hui à 11:42 (Bénin UTC+1)
      </div>
</div>

<div class="p-lg bg-surface-container-lowest flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-md">

<div class="relative flex-1">
<span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-lg">search</span>
<input class="w-full h-11 pl-xl pr-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:bg-surface-container-lowest shadow-sm font-body-sm text-body-sm transition-all" id="search-input" placeholder="Rechercher une catégorie, mot-clé, métier..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}">
</div>

<div class="flex flex-wrap sm:flex-nowrap items-center gap-sm">

<div class="relative min-w-[140px] flex-1 sm:flex-none">
<select class="w-full h-11 px-sm pr-lg rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md appearance-none focus:outline-none shadow-sm cursor-pointer" id="filter-status" data-value="${vm.statusFilter ?? ''}" data-change="${vm.act(($event) => { vm.statusFilter = vm.typed(vm.statusFilter, $event.target.value); vm.onFilterChange(); })}">
<option value="">Tous les statuts</option>
<option value="active">Actives uniquement</option>
<option value="inactive">Inactives uniquement</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-lg">expand_more</span>
</div>

<div class="relative min-w-[170px] flex-1 sm:flex-none">
<select class="w-full h-11 px-sm pr-lg rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md appearance-none focus:outline-none shadow-sm cursor-pointer" id="filter-sort" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
<option value="name-asc">Nom (A - Z)</option>
<option value="name-desc">Nom (Z - A)</option>
<option value="recent">Plus récentes</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-lg">sort</span>
</div>

<button class="h-11 px-sm rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-surface-container-highest transition-colors flex items-center gap-xs shrink-0" title="Réinitialiser les filtres" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<span class="material-symbols-outlined text-lg">restart_alt</span>
<span class="hidden md:inline">Réinitialiser</span>
</button>
</div>
</div>

<div class="w-full overflow-x-auto" id="view-real">
<table class="w-full text-left font-body-sm text-body-sm text-on-surface min-w-[960px]">
<thead>
<tr class="bg-surface-container-low text-secondary font-label-sm text-label-sm uppercase tracking-wider">
<th class="py-sm px-lg font-semibold w-72">Catégorie</th>
<th class="py-sm px-md font-semibold">Description</th>
<th class="py-sm px-md font-semibold text-center w-28">Services</th>
<th class="py-sm px-md font-semibold text-center w-28">Artisans</th>
<th class="py-sm px-md font-semibold text-center w-28">Statut</th>
<th class="py-sm px-md font-semibold w-32">Création</th>
<th class="py-sm px-lg font-semibold text-right w-36">Actions</th>
</tr>
</thead>
<tbody class="divide-y divide-transparent" id="categories-table-body">
${(vm.error) ? html`
<tr><td class="py-md px-lg text-error" colspan="7">${vm.error}</td></tr>
` : ''}
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((c, $index) => html`
<tr class="hover:bg-surface-container-low/60 transition-colors group">
<td class="py-md px-lg">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-xl">category</span>
</div>
<div>
<span class="font-title text-title text-on-surface group-hover:text-primary transition-colors block leading-tight">${c.name}</span>
<span class="font-caption text-caption text-secondary">Slug: /${c.slug}</span>
</div>
</div>
</td>
<td class="py-md px-md text-secondary">
<p class="line-clamp-2">${c.description || '—'}</p>
</td>
<td class="py-md px-md text-center">
<span class="inline-flex items-center justify-center px-xs py-xxs rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">${c.sort_order}</span>
</td>
<td class="py-md px-md text-center">
<span class="inline-flex items-center justify-center px-xs py-xxs rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold">#${c.id}</span>
</td>
<td class="py-md px-md text-center">
${(c.is_active !== false) ? html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
Actif
</span>
` : html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container-high text-secondary font-caption text-caption font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
Inactif
</span>
`}
</td>
<td class="py-md px-md text-secondary font-label-sm text-label-sm">—</td>
<td class="py-md px-lg text-right">
<div class="flex items-center justify-end gap-xs">
<button class="p-xs rounded-lg hover:bg-surface-container-high text-secondary hover:text-on-surface transition-colors" type="button" title="Activer / désactiver" data-click="${vm.act(($event) => { vm.toggle(c); })}">
<span class="material-symbols-outlined text-lg">${c.is_active !== false ? 'pause' : 'play_arrow'}</span>
</button>
</div>
</td>
</tr>
`) : html`
<tr><td class="py-lg px-lg text-center text-secondary" colspan="7">Aucune catégorie.</td></tr>
`}
</tbody>
</table>
</div>

<div class="hidden p-3xl text-center flex flex-col items-center justify-center" id="view-empty">
<div class="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center text-secondary mb-md">
<span class="material-symbols-outlined text-4xl">folder_off</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Aucune catégorie trouvée</h3>
<p class="font-body-md text-body-md text-secondary max-w-md mt-xs mb-lg">
        Aucune catégorie ne correspond à vos critères de recherche ou la base de données est actuellement vide.
      </p>
<div class="flex items-center gap-sm">
<button class="h-10 px-md rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-surface-container-highest transition-colors">
          Effacer la recherche
        </button>
<button class="h-10 px-md rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md hover:bg-primary transition-colors">
          Créer une catégorie
        </button>
</div>
</div>

<div class="hidden w-full p-lg flex flex-col gap-md animate-pulse" id="view-skeleton">
<div class="h-10 bg-surface-container rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container rounded-lg w-full">
</div>
<div class="h-12 bg-surface-container rounded-lg w-full">
</div>
<div class="h-10 bg-surface-container rounded-lg w-1/3 self-end">
</div>
</div>

<div class="p-lg bg-surface-container-lowest flex flex-col sm:flex-row items-center justify-between gap-md border-t border-transparent">
<div class="flex items-center gap-md text-secondary font-body-sm text-body-sm">
<span>Affichage de <span class="font-semibold text-on-surface">${vm.pager.from(vm.filtered().length)}</span> à <span class="font-semibold text-on-surface">${vm.pager.to(vm.filtered().length)}</span> sur <span class="font-semibold text-on-surface">${vm.filtered().length}</span> catégories</span>
<div class="hidden md:flex items-center gap-xs">
<span>Lignes par page :</span>
<select class="bg-surface-container-low text-on-surface rounded-lg px-xs py-xxs font-label-sm text-label-sm focus:outline-none" data-value="${vm.pager.perPage ?? ''}" data-change="${vm.act(($event) => { vm.pager.setPerPage($event.target.value); })}">
<option value="${10}">10</option>
<option value="${25}">25</option>
<option value="${50}">50</option>
</select>
</div>
</div>
<div class="flex items-center gap-xs">
<button class="h-9 px-sm rounded-lg bg-surface-container-low text-secondary font-label-sm text-label-sm flex items-center gap-xxs" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">
<span class="material-symbols-outlined text-base">chevron_left</span>
<span>Précédent</span>
</button>
${vm.each(vm.pager.pages(vm.filtered().length)).map((n, $index) => html`
<button class="h-9 w-9 rounded-lg font-label-sm text-label-sm${(vm.pager.page === n) ? ' bg-primary' : ''}${(vm.pager.page === n) ? ' text-on-primary' : ''}${(vm.pager.page === n) ? ' font-bold' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
`)}
<button class="h-9 px-sm rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container-high font-label-sm text-label-sm flex items-center gap-xxs transition-colors" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.filtered().length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.filtered().length); })}">
<span>Suivant</span>
<span class="material-symbols-outlined text-base">chevron_right</span>
</button>
</div>
</div>
</div>
${(vm.showForm) ? html`
<div class="fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-sm flex items-center justify-center p-md" id="modal-add-category" data-click="${vm.act(($event) => { vm.closeForm(); })}">
<div class="bg-surface-container-lowest rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col" data-click="${vm.act(($event) => { $event.stopPropagation(); })}">
<div class="px-lg py-md bg-surface-container-low flex items-center justify-between">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">category</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Ajouter une catégorie</h3>
</div>
<button class="p-xxs rounded-lg hover:bg-surface-container-high text-secondary hover:text-on-surface transition-colors" type="button" data-click="${vm.act(($event) => { vm.closeForm(); })}">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<form class="p-lg flex flex-col gap-md" data-submit="${vm.act(($event) => { vm.add(); })}">
<div>
<label class="block font-label-md text-label-md text-on-surface mb-xxs">Nom de la catégorie <span class="text-error">*</span>
</label>
<input class="w-full h-11 px-sm rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:bg-surface-container-lowest shadow-sm font-body-sm text-body-sm transition-all" name="catName" placeholder="Ex: Vitrerie &amp; Miroiterie" required type="text" data-value="${vm.name ?? ''}" data-input="${vm.act(($event) => { vm.name = vm.typed(vm.name, $event.target.value); })}">
<p class="font-caption text-caption text-secondary mt-xxs">Le slug d'URL sera automatiquement généré.</p>
</div>

<div>
<label class="block font-label-md text-label-md text-on-surface mb-xxs">Icône représentative</label>
<div class="grid grid-cols-6 gap-xs p-xs bg-surface-container-low rounded-lg">
<label class="flex items-center justify-center h-10 rounded-lg cursor-pointer hover:bg-surface-container-high has-[:checked]:bg-primary has-[:checked]:text-on-primary text-secondary">
<input class="sr-only" checked="" name="icon-choice" type="radio" value="construction">
<span class="material-symbols-outlined text-xl">construction</span>
</label>
<label class="flex items-center justify-center h-10 rounded-lg cursor-pointer hover:bg-surface-container-high has-[:checked]:bg-primary has-[:checked]:text-on-primary text-secondary">
<input class="sr-only" name="icon-choice" type="radio" value="roofing">
<span class="material-symbols-outlined text-xl">roofing</span>
</label>
<label class="flex items-center justify-center h-10 rounded-lg cursor-pointer hover:bg-surface-container-high has-[:checked]:bg-primary has-[:checked]:text-on-primary text-secondary">
<input class="sr-only" name="icon-choice" type="radio" value="brush">
<span class="material-symbols-outlined text-xl">brush</span>
</label>
<label class="flex items-center justify-center h-10 rounded-lg cursor-pointer hover:bg-surface-container-high has-[:checked]:bg-primary has-[:checked]:text-on-primary text-secondary">
<input class="sr-only" name="icon-choice" type="radio" value="lock">
<span class="material-symbols-outlined text-xl">lock</span>
</label>
<label class="flex items-center justify-center h-10 rounded-lg cursor-pointer hover:bg-surface-container-high has-[:checked]:bg-primary has-[:checked]:text-on-primary text-secondary">
<input class="sr-only" name="icon-choice" type="radio" value="precision_manufacturing">
<span class="material-symbols-outlined text-xl">precision_manufacturing</span>
</label>
<label class="flex items-center justify-center h-10 rounded-lg cursor-pointer hover:bg-surface-container-high has-[:checked]:bg-primary has-[:checked]:text-on-primary text-secondary">
<input class="sr-only" name="icon-choice" type="radio" value="engineering">
<span class="material-symbols-outlined text-xl">engineering</span>
</label>
</div>
</div>

<div>
<label class="block font-label-md text-label-md text-on-surface mb-xxs">Description courte</label>
<textarea class="w-full p-sm rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:bg-surface-container-lowest shadow-sm font-body-sm text-body-sm transition-all resize-none" name="catDesc" placeholder="Présentez les travaux et compétences rattachés à cette catégorie..." rows="3" data-value="${vm.description ?? ''}" data-input="${vm.act(($event) => { vm.description = vm.typed(vm.description, $event.target.value); })}">
</textarea>
${(vm.error) ? html`
<p class="font-caption text-caption text-error mt-xxs">${vm.error}</p>
` : ''}
</div>

<div class="flex items-center justify-between p-sm bg-surface-container-low rounded-lg">
<div>
<div class="font-label-md text-label-md text-on-surface">Activer immédiatement</div>
<div class="font-caption text-caption text-secondary">Rendre visible dès maintenant sur ProcheArtisan</div>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox">
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="flex items-center justify-end gap-sm pt-xs">
<button class="h-10 px-md rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-surface-container-highest transition-colors" type="button" data-click="${vm.act(($event) => { vm.closeForm(); })}">
            Annuler
          </button>
<button class="h-10 px-md rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm" type="submit">
            Créer la catégorie
          </button>
</div>
</form>
</div>
</div>
` : ''}

<div class="fixed inset-0 z-50 hidden bg-inverse-surface/40 backdrop-blur-sm flex items-center justify-center p-md" id="modal-delete-alert">
<div class="bg-surface-container-lowest rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
<div class="p-lg flex flex-col items-center text-center">
<div class="w-14 h-14 rounded-full bg-error-container text-on-error-container flex items-center justify-center mb-md">
<span class="material-symbols-outlined text-3xl">error</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface mb-xxs">Suppression protégée</h3>
<p class="font-body-sm text-body-sm text-secondary mb-md" id="delete-alert-message">
          Suppression impossible : 42 artisans et 18 services sont rattachés à cette catégorie. Veuillez plutôt la désactiver pour ne pas corrompre les profils artisans existants.
        </p>
<div class="flex items-center gap-sm w-full">
<button class="flex-1 h-10 px-md rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-surface-container-highest transition-colors" type="button">
            Fermer
          </button>
<button class="flex-1 h-10 px-md rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors" type="button">
            Désactiver à la place
          </button>
</div>
</div>
</div>
</div>
${(vm.toastVisible) ? html`
<div class="fixed top-6 right-6 z-50 bg-inverse-surface text-inverse-on-surface px-md py-sm rounded-xl shadow-xl flex items-center gap-sm">
<span class="material-symbols-outlined text-primary-fixed">check_circle</span>
<span class="font-body-sm text-body-sm">${vm.toastMessage}</span>
</div>
` : ''}
</div>

</main>`;
