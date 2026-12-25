// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 bg-background px-xl py-lg w-full">
<div class="flex flex-col w-full gap-xl max-w-7xl mx-auto pb-2xl">

<header class="flex flex-col md:flex-row md:items-center justify-between gap-md">
<div class="flex flex-col gap-xxs">
<div class="flex items-center gap-sm">
<h1 class="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Mes réalisations</h1>
<span class="inline-flex items-center px-xs py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold">
          ${vm.items.length} projets
        </span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant max-w-2xl">
        Présentez vos travaux pour permettre aux clients de découvrir votre savoir-faire. Les réalisations visibles ici pourront apparaître sur votre profil public.
      </p>
</div>
<div class="flex items-center gap-sm">
<button class="inline-flex items-center justify-center gap-xs px-lg py-xs h-11 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" type="button" ${(vm.atLimit()) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openAdd(); })}">
<span class="material-symbols-outlined text-[20px]">add_circle</span>
<span>Ajouter une réalisation</span>
</button>
</div>
</header>

<section class="grid grid-cols-1 md:grid-cols-3 gap-md">

<div class="flex items-center gap-md p-lg rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-12 h-12 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-fixed shrink-0">
<span class="material-symbols-outlined text-[26px]">folder_special</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-caption text-caption uppercase font-semibold text-outline tracking-wider">Total des réalisations</span>
<div class="flex items-baseline gap-xs mt-xxs">
<span class="font-headline-md text-headline-md font-bold text-on-surface">${vm.items.length}</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">enregistrées</span>
</div>
<span class="font-caption text-caption text-secondary mt-0.5">Réparties sur 2 catégories</span>
</div>
</div>

<div class="flex items-center gap-md p-lg rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed shrink-0">
<span class="material-symbols-outlined text-[26px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-xs">
<span class="font-caption text-caption uppercase font-semibold text-primary tracking-wider">Réalisations publiées</span>
<span class="w-2 h-2 rounded-full bg-primary animate-pulse">
</span>
</div>
<div class="flex items-baseline gap-xs mt-xxs">
<span class="font-headline-md text-headline-md font-bold text-on-surface">${vm.publishedCount()}</span>
<span class="font-label-sm text-label-sm text-primary font-medium">en ligne</span>
</div>
<span class="font-caption text-caption text-on-surface-variant mt-0.5">Affichées sur le profil public</span>
</div>
</div>

<div class="flex items-center gap-md p-lg rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
<span class="material-symbols-outlined text-[26px]">visibility_off</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-caption text-caption uppercase font-semibold text-outline tracking-wider">Réalisations en brouillon</span>
<div class="flex items-baseline gap-xs mt-xxs">
<span class="font-headline-md text-headline-md font-bold text-on-surface">${vm.draftCount()}</span>
<span class="font-label-sm text-label-sm text-outline">en attente</span>
</div>
<span class="font-caption text-caption text-on-surface-variant mt-0.5">Non visible par les clients</span>
</div>
</div>
</section>

<aside class="flex items-start gap-md p-md rounded-xl bg-surface-container-low text-on-surface shadow-sm">
<div class="w-9 h-9 rounded-lg bg-tertiary-container/15 text-tertiary flex items-center justify-center shrink-0 mt-0.5">
<span class="material-symbols-outlined text-[22px]">tips_and_updates</span>
</div>
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm w-full">
<div class="text-body-md font-body-md text-on-surface">
<span class="font-semibold text-on-surface">Conseil visibilité :</span> Les réalisations publiées renforcent directement l'indice de confiance de votre profil public auprès des particuliers qui recherchent un artisan certifié à Cotonou et Calavi.
      </div>
<a class="inline-flex items-center gap-xxs font-label-sm text-label-sm font-semibold text-primary hover:text-primary-container whitespace-nowrap" href="/artisan/profile">
<span>Voir mon profil</span>
<span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
</aside>

<section class="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-md p-md rounded-xl bg-surface-container-lowest shadow-sm">

<div class="relative flex-1 min-w-[260px]">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-outline pointer-events-none">search</span>
<input class="w-full h-11 pl-10 pr-4 rounded-lg bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 focus:outline-none transition-shadow duration-150" id="search-input" name="achievement_q" placeholder="Rechercher une réalisation..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); })}">
</div>
<div class="flex flex-wrap items-center gap-sm">

<div class="flex items-center p-1 rounded-lg bg-surface-container-low text-label-sm font-label-sm">
<button class=" ${vm.statusTabClass('all')}" type="button" data-click="${vm.act(($event) => { vm.setStatus('all'); })}">Toutes (${vm.items.length})</button>
<button class=" ${vm.statusTabClass('published')}" type="button" data-click="${vm.act(($event) => { vm.setStatus('published'); })}">Publiées (${vm.publishedCount()})</button>
<button class=" ${vm.statusTabClass('draft')}" type="button" data-click="${vm.act(($event) => { vm.setStatus('draft'); })}">Brouillons (${vm.draftCount()})</button>
</div>

<div class="relative">
<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none cursor-pointer focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm" name="categoryFilter" data-value="${vm.categoryFilter ?? ''}" data-change="${vm.act(($event) => { vm.categoryFilter = vm.typed(vm.categoryFilter, $event.target.value); })}">
<option value="">Toutes les catégories</option>
${vm.each(vm.categories()).map((c, $index) => html`
<option value="${c}">${c}</option>
`)}
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none">expand_more</span>
</div>

<div class="relative">
<select class="h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none cursor-pointer focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm" name="sortBy" data-value="${vm.sortBy ?? ''}" data-change="${vm.act(($event) => { vm.sortBy = vm.typed(vm.sortBy, $event.target.value); })}">
<option value="recent">Plus récentes</option>
<option value="ancien">Plus anciennes</option>
<option value="alpha">Titre (A - Z)</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none">swap_vert</span>
</div>
</div>
</section>

<section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
${vm.each(vm.filtered()).length ? vm.each(vm.filtered()).map((a, $index) => html`
<article class="group flex flex-col justify-between rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
<div class="relative w-full h-52 overflow-hidden bg-surface-container">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="${a.title}" src="${vm.url(a.image_url)}">
<div class="absolute top-3 left-3">
<span class="inline-flex items-center gap-1.5 px-sm py-1 rounded-full bg-surface-container-lowest/90 text-primary font-label-sm font-semibold shadow-sm">${a.publication_status === 'published' ? 'Publiée' : 'Brouillon'}</span>
</div>
</div>
<div class="p-lg flex flex-col gap-sm">
<span class="font-label-sm font-semibold text-primary uppercase">${a.service?.name}</span>
<span class="font-caption text-outline">${vm.date(a.completed_on, 'd MMM y')}</span>
<h3 class="font-title text-title text-on-surface font-bold line-clamp-1">${a.title}</h3>
<p class="font-body-sm text-on-surface-variant line-clamp-2">${a.description}</p>
</div>
<div class="px-lg py-sm bg-surface-container-low flex items-center justify-end">
<button class="p-xs rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container" type="button" data-click="${vm.act(($event) => { vm.confirmDelete(a); })}">
<span class="material-symbols-outlined text-[20px]">delete</span>
</button>
</div>
</article>
`) : html`
<p class="col-span-full p-xl rounded-xl bg-surface-container-lowest text-on-surface-variant">${vm.items.length ? 'Aucune réalisation ne correspond à ces filtres.' : 'Aucune réalisation. Ajoutez vos photos de chantiers.'}</p>
`}
</section>

<div class="fixed inset-0 z-50 overflow-y-auto bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-md${(!vm.showAdd) ? ' hidden' : ''}" id="modal-add-achievement">
<div class="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">

<div class="px-xl py-lg bg-surface-container-lowest flex items-center justify-between">
<div class="flex flex-col">
<h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Ajouter une nouvelle réalisation</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">Valorisez vos compétences avec une fiche photo complète.</p>
</div>
<button class="w-8 h-8 rounded-full flex items-center justify-center text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button" data-click="${vm.act(($event) => { vm.showAdd = false; })}">
<span class="material-symbols-outlined text-[22px]">close</span>
</button>
</div>

<form class="p-xl flex flex-col gap-lg max-h-[75vh] overflow-y-auto" data-submit="${vm.act(($event) => { vm.add(); })}">

<div class="flex flex-col gap-xs">
<label class="font-label-md text-label-md text-on-surface font-semibold">Photo principale &amp; galerie</label>
<label class="flex flex-col items-center justify-center p-xl rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer text-center group">
<input class="hidden" type="file" accept="image/*" data-change="${vm.act(($event) => { vm.onImage($event); })}">
<div class="w-12 h-12 rounded-full bg-primary-container/10 group-hover:bg-primary-container/20 text-primary flex items-center justify-center mb-xs transition-colors">
<span class="material-symbols-outlined text-[26px]">add_a_photo</span>
</div>
<span class="font-label-md text-label-md font-semibold text-on-surface">Glissez-déposez votre photo ou cliquez ici</span>
<span class="font-caption text-caption text-outline mt-0.5">JPG, PNG jusqu'à 5 Mo. ${vm.image ? vm.image.name : 'Format horizontal recommandé.'}</span>
</label>
</div>

<div class="flex flex-col gap-xs">
<label class="font-label-md text-label-md text-on-surface font-semibold" for="achievement-title">Titre du chantier / projet <span class="text-error">*</span>
</label>
<input class="h-11 px-sm rounded-lg bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm" id="achievement-title" name="title" placeholder="Ex : Installation split climatiseur 1.5 CV" required type="text" data-value="${vm.title ?? ''}" data-input="${vm.act(($event) => { vm.title = vm.typed(vm.title, $event.target.value); })}">
</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
<div class="flex flex-col gap-xs">
<label class="font-label-md text-label-md text-on-surface font-semibold" for="achievement-cat">Catégorie de métier <span class="text-error">*</span>
</label>
<div class="relative">
<select class="w-full h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest text-label-md font-label-md text-on-surface appearance-none focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm" id="achievement-cat" required="">
<option disabled="" selected="" value="">Sélectionner un métier</option>
<option value="plomberie">Plomberie &amp; Sanitaire</option>
<option value="electricite">Électricité générale</option>
<option value="froid">Froid &amp; Climatisation</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none">expand_more</span>
</div>
</div>
<div class="flex flex-col gap-xs">
<label class="font-label-md text-label-md text-on-surface font-semibold" for="achievement-date">Date de réalisation</label>
<input class="h-11 px-sm rounded-lg bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm" id="achievement-date" type="date" name="completed_on" data-value="${vm.completed_on ?? ''}" data-input="${vm.act(($event) => { vm.completed_on = vm.typed(vm.completed_on, $event.target.value); })}">
</div>
</div>

<div class="flex flex-col gap-xs">
<label class="font-label-md text-label-md text-on-surface font-semibold" for="achievement-service">Lier à un service existant</label>
<div class="relative">
<select class="w-full h-11 pl-sm pr-8 rounded-lg bg-surface-container-lowest" id="achievement-service" name="service_id" data-value="${vm.service_id ?? ''}" data-change="${vm.act(($event) => { vm.service_id = vm.typed(vm.service_id, $event.target.value); })}">
<option value="${null}">Aucun service associé</option>
${vm.each(vm.offers).map((o, $index) => html` <option value="${o.service.id}">${o.service.name}</option> `)}
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none">link</span>
</div>
<span class="font-caption text-caption text-outline">Permet aux clients d'ajouter directement ce service au devis.</span>
</div>

<div class="flex flex-col gap-xs">
<div class="flex items-center justify-between">
<label class="font-label-md text-label-md text-on-surface font-semibold" for="achievement-desc">Description détaillée des travaux</label>
<span class="font-caption text-caption text-outline" id="char-counter">142 / 1000</span>
</div>
<textarea class="p-sm rounded-lg bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm placeholder:text-outline" id="achievement-desc" name="description" maxlength="1000" placeholder="Détaillez les contraintes techniques, le matériel installé et le résultat obtenu pour rassurer vos futurs prospects..." rows="4" data-value="${vm.description ?? ''}" data-input="${vm.act(($event) => { vm.description = vm.typed(vm.description, $event.target.value); })}"></textarea>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-sm">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">Publier immédiatement sur le profil public</span>
<span class="font-caption text-caption text-on-surface-variant">Si désactivé, la réalisation sera enregistrée sous forme de brouillon secret.</span>
</div>
<label class="relative inline-flex items-center cursor-pointer shrink-0">
<input class="sr-only peer" type="checkbox" name="publishNow" ${vm.publishNow ? html`checked` : ''} data-change="${vm.act(($event) => { vm.publishNow = $event.target.checked; })}">
<div class="w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="pt-sm flex items-center justify-end gap-sm">
<button class="px-lg py-xs h-11 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-md text-label-md font-semibold transition-colors" type="button" data-click="${vm.act(($event) => { vm.showAdd = false; })}">
            Annuler
          </button>
<button class="px-xl py-xs h-11 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm transition-colors flex items-center gap-xs" type="submit">
<span class="material-symbols-outlined text-[20px]">check</span>
<span>Enregistrer la réalisation</span>
</button>
</div>
</form>
</div>
</div>

<div class="fixed inset-0 z-50 overflow-y-auto bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-md${(!vm.pendingDelete) ? ' hidden' : ''}" id="modal-delete-confirm">
<div class="relative w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl p-xl flex flex-col gap-md animate-in fade-in zoom-in-95 duration-150">
<div class="w-12 h-12 rounded-full bg-error-container text-error flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[28px]">warning</span>
</div>
<div class="flex flex-col gap-xs">
<h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">Supprimer cette réalisation ?</h3>
<p class="font-body-md text-body-md text-on-surface-variant">
          Cette réalisation sera définitivement retirée de votre profil public et de votre galerie. Cette action ne supprimera pas les devis ou services associés.
        </p>
</div>
<div class="flex items-center justify-end gap-sm pt-xs">
<button class="px-md py-xs h-10 rounded-lg text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-semibold transition-colors" type="button" data-click="${vm.act(($event) => { vm.pendingDelete = null; })}">
          Annuler
        </button>
<button class="px-lg py-xs h-10 rounded-lg bg-error hover:opacity-90 text-on-error font-label-md text-label-md font-semibold shadow-sm transition-opacity" type="button" data-click="${vm.act(($event) => { vm.remove(); })}">
          Supprimer
        </button>
</div>
</div>
</div>

<section class="mt-md rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
<button class="w-full px-lg py-md flex items-center justify-between bg-surface-container-low hover:bg-surface-container transition-colors text-left cursor-pointer" type="button">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[22px] text-primary">developer_mode</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md font-bold text-on-surface">États systèmes &amp; Documentation technique (Angular / API REST)</span>
<span class="font-caption text-caption text-on-surface-variant">Prévisualisation des états vides, chargement (skeletons), et erreurs HTTP Sanctum.</span>
</div>
</div>
<span class="material-symbols-outlined text-outline transition-transform duration-200" id="icon-tech-toggle">expand_more</span>
</button>
<div class="hidden p-lg flex flex-col gap-xl" id="tech-states-panel">

<div class="p-md rounded-lg bg-surface-container-lowest flex flex-col gap-xs font-mono text-[12px] text-on-surface">
<div class="flex items-center gap-xs text-primary font-bold">
<span class="material-symbols-outlined text-[16px]">api</span>
<span>Endpoints REST Laravel 11 / Sanctum :</span>
</div>
<ul class="space-y-1 text-on-surface-variant pl-4 list-disc">
<li>
<span class="text-primary font-semibold">GET</span> <code class="text-on-surface">/api/artisan/achievements</code> - Liste paginée avec filtres (status, category_id)</li>
<li>
<span class="text-tertiary font-semibold">POST</span> <code class="text-on-surface">/api/artisan/achievements</code> - Création multipart/form-data (Laravel Storage: disk 'public')</li>
<li>
<span class="text-secondary font-semibold">PUT</span> <code class="text-on-surface">/api/artisan/achievements/&#123;id&#125;</code> - Mise à jour du statut ou des métadonnées</li>
<li>
<span class="text-error font-semibold">DELETE</span> <code class="text-on-surface">/api/artisan/achievements/&#123;id&#125;</code> - Suppression et purge S3/local</li>
</ul>
</div>

<div class="flex flex-col items-center justify-center p-xl rounded-xl bg-surface-container-low text-center">
<div class="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center text-outline mb-sm">
<span class="material-symbols-outlined text-[36px]">photo_library</span>
</div>
<h4 class="font-headline-sm text-headline-sm font-semibold text-on-surface">Aucune réalisation pour le moment</h4>
<p class="font-body-md text-body-md text-on-surface-variant max-w-md mt-1 mb-md">
          Ajoutez votre tout premier chantier pour convaincre les clients de faire appel à vous.
        </p>
<button class="px-md py-xs h-10 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold hover:bg-primary-container transition-colors" type="button" data-click="${vm.act(($event) => { vm.openAdd(); })}">
          + Ajouter ma 1ère réalisation
        </button>
</div>

<div class="flex flex-col gap-xs">
<span class="font-label-sm text-label-sm uppercase font-semibold text-outline tracking-wider">Aperçu skeleton de chargement (Angular NgRx / Signal) :</span>
<div class="grid grid-cols-1 md:grid-cols-3 gap-md">
<div class="flex flex-col rounded-xl bg-surface-container-low overflow-hidden animate-pulse">
<div class="h-44 bg-surface-container-high w-full">
</div>
<div class="p-md flex flex-col gap-xs">
<div class="h-4 bg-surface-container-high rounded w-1/3">
</div>
<div class="h-5 bg-surface-container-high rounded w-3/4">
</div>
<div class="h-3 bg-surface-container-high rounded w-full">
</div>
<div class="h-3 bg-surface-container-high rounded w-2/3">
</div>
</div>
</div>
<div class="flex flex-col rounded-xl bg-surface-container-low overflow-hidden animate-pulse hidden md:flex">
<div class="h-44 bg-surface-container-high w-full">
</div>
<div class="p-md flex flex-col gap-xs">
<div class="h-4 bg-surface-container-high rounded w-1/3">
</div>
<div class="h-5 bg-surface-container-high rounded w-3/4">
</div>
<div class="h-3 bg-surface-container-high rounded w-full">
</div>
<div class="h-3 bg-surface-container-high rounded w-2/3">
</div>
</div>
</div>
<div class="flex flex-col rounded-xl bg-surface-container-low overflow-hidden animate-pulse hidden lg:flex">
<div class="h-44 bg-surface-container-high w-full">
</div>
<div class="p-md flex flex-col gap-xs">
<div class="h-4 bg-surface-container-high rounded w-1/3">
</div>
<div class="h-5 bg-surface-container-high rounded w-3/4">
</div>
<div class="h-3 bg-surface-container-high rounded w-full">
</div>
<div class="h-3 bg-surface-container-high rounded w-2/3">
</div>
</div>
</div>
</div>
</div>

<div class="flex items-center justify-between p-md rounded-xl bg-error-container/40 text-on-surface">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[24px] text-error">cloud_off</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md font-semibold text-on-surface">Impossible de charger vos réalisations</span>
<span class="font-caption text-caption text-on-surface-variant">Une erreur réseau est survenue lors de la synchronisation avec le serveur.</span>
</div>
</div>
<button class="px-md py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-sm text-label-sm font-semibold hover:bg-surface-container transition-colors shadow-sm" type="button">
          Réessayer
        </button>
</div>
</div>
</section>
</div>
${(vm.toast) ? html`
<div class="fixed top-20 right-6 z-50 max-w-sm bg-inverse-surface text-inverse-on-surface px-md py-sm rounded-xl shadow-xl flex items-center gap-sm">
<span class="material-symbols-outlined text-primary-fixed">check_circle</span>
<span class="font-body-sm text-body-sm">${vm.toast}</span>
</div>
` : ''}
</main>`;
