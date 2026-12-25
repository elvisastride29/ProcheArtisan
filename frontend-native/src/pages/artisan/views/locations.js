// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 bg-background px-xl py-lg w-full">
<div class="flex flex-col w-full">



<div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-md pb-xl">
<div class="flex flex-col gap-xxs">

<nav class="flex items-center gap-xs font-label-sm text-label-sm text-on-surface-variant">
<a class="hover:text-primary transition-colors" href="/artisan/dashboard">Espace Artisan</a>
<span class="material-symbols-outlined text-[14px]">chevron_right</span>
<span class="text-on-surface font-semibold">Zones d'intervention</span>
</nav>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-xxs">
        Zones d'intervention
      </h1>
<p class="font-body-md text-body-md text-on-surface-variant">
        Indiquez les zones dans lesquelles vous acceptez d'intervenir pour recevoir des chantiers ciblés.
      </p>
</div>
<div class="flex items-center gap-sm">
<button class="bg-primary text-on-primary hover:bg-primary-container transition-all px-lg py-sm rounded-lg font-label-md text-label-md flex items-center gap-xs shadow-sm shadow-primary/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" id="btn-open-modal" type="button" ${(vm.atLimit()) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openAdd(); })}">
<span class="material-symbols-outlined text-[20px]">add_location_alt</span>
<span>+ Ajouter une zone</span>
</button>
</div>
</div>

<div class="mb-xl p-md rounded-xl bg-surface-container-low flex items-start gap-sm shadow-sm">
<div class="w-8 h-8 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 shadow-sm">
<span class="material-symbols-outlined text-[20px]">info</span>
</div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">Optimisation du référencement local</span>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-[2px]">
        Ces informations permettent aux particuliers de trouver votre profil lors des recherches dans vos zones d'action.
        ${(vm.atLimit()) ? html`
        <a class="text-primary font-semibold" href="/artisan/subscription"> Passez en Premium</a> pour des zones illimitées.
        ` : ''}
      </p>
</div>
</div>

<div class="grid grid-cols-1 md:grid-cols-3 gap-lg mb-2xl">

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
<div class="flex items-center justify-between gap-sm mb-md">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Zone d'attachement</span>
<span class="px-xs py-[2px] rounded-full bg-primary-fixed text-on-primary-fixed font-caption text-caption font-semibold flex items-center gap-[3px]">
<span class="material-symbols-outlined text-[13px]">stars</span>
          Prioritaire
        </span>
</div>
<div>
<div class="font-title text-title font-bold text-on-surface">${vm.primary()?.district || vm.primary()?.city || "—"}</div>
<div class="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-xxs mt-xxs">
<span class="material-symbols-outlined text-[16px] text-primary">location_on</span>
          ${vm.primary()?.city || "Aucune zone"}
        </div>
</div>
<div class="mt-md pt-sm bg-surface-container-low -mx-lg -mb-lg px-lg py-xs rounded-b-xl flex items-center justify-between text-on-surface-variant font-caption text-caption">
<span>Référencé en pôle n°1</span>
<span class="font-semibold text-primary">${vm.items.length} zone(s)</span>
</div>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
<div class="flex items-center justify-between gap-sm mb-md">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Périmètre couvert</span>
<span class="w-7 h-7 rounded-lg bg-surface-container-high text-on-surface flex items-center justify-center">
<span class="material-symbols-outlined text-[16px]">grid_view</span>
</span>
</div>
<div>
<div class="font-title text-title font-bold text-on-surface">${vm.items.length} secteurs actifs</div>
<div class="font-body-sm text-body-sm text-on-surface-variant mt-xxs">
          Répartis sur ${vm.communes().length} commune(s)
        </div>
</div>
<div class="mt-md pt-sm bg-surface-container-low -mx-lg -mb-lg px-lg py-xs rounded-b-xl flex items-center justify-between text-on-surface-variant font-caption text-caption">
<span>Disponibilité artisan</span>
<span class="inline-flex items-center gap-[4px] font-semibold text-primary">
<span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse">
</span> Immédiate
        </span>
</div>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
<div class="flex items-center justify-between gap-sm mb-md">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Rayon d'action étendu</span>
<span class="w-7 h-7 rounded-lg bg-surface-container-high text-tertiary flex items-center justify-center">
<span class="material-symbols-outlined text-[16px]">radar</span>
</span>
</div>
<div>
<div class="font-title text-title font-bold text-on-surface">${vm.communes().length} commune(s)</div>
<div class="font-body-sm text-body-sm text-on-surface-variant mt-xxs">
          ${vm.communes().join(', ') || 'Aucune commune renseignée'}
        </div>
</div>
<div class="mt-md pt-sm bg-surface-container-low -mx-lg -mb-lg px-lg py-xs rounded-b-xl flex items-center justify-between text-on-surface-variant font-caption text-caption">
<span>Frais de déplacement</span>
<span class="font-semibold text-on-surface">Standard inclus</span>
</div>
</div>
</div>

<div class="relative bg-surface-container-lowest rounded-2xl shadow-sm overflow-hidden mb-2xl p-xl">
<div class="absolute -right-16 -top-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none">
</div>
<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-lg relative z-10">
<div class="flex items-start gap-lg">
<div class="w-16 h-16 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 shadow-md shadow-primary/20">
<span class="material-symbols-outlined text-[32px]">share_location</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-sm flex-wrap">
<span class="px-sm py-xxs rounded-full bg-primary text-on-primary font-label-sm text-label-sm font-semibold flex items-center gap-xxs shadow-sm">
<span class="material-symbols-outlined text-[15px]" style="font-variation-settings: 'FILL' 1;">star</span>
              Zone Principale Configurée
            </span>
<span class="font-label-sm text-label-sm text-primary font-medium flex items-center gap-[4px]">
<span class="w-2 h-2 rounded-full bg-primary">
</span>
              En ligne &amp; Visible
            </span>
</div>
<h2 class="font-headline-md text-headline-md font-bold text-on-surface mt-xs">
            ${vm.primary()?.district || vm.primary()?.city || 'Aucune zone principale'} <span class="font-body-lg text-body-lg text-on-surface-variant font-normal">— ${vm.primary()?.city || 'À renseigner'}</span>
</h2>
<p class="font-body-md text-body-md text-on-surface-variant mt-xxs max-w-2xl">
            Votre zone principale détermine où les clients vous voient en priorité dans les recherches locales.
          </p>
<div class="flex items-center gap-lg mt-md text-on-surface-variant font-body-sm text-body-sm flex-wrap">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[18px] text-outline">grid_view</span>
<span>Zones actives : <strong>${vm.items.length}</strong></span>
</div>
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[18px] text-outline">location_city</span>
<span>Communes : <strong>${vm.communes().length}</strong></span>
</div>
</div>
</div>
</div>
<div class="flex flex-wrap lg:flex-col sm:flex-row gap-xs lg:shrink-0">
<button class="px-md py-xs rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-xs" type="button" data-click="${vm.act(($event) => { vm.openEdit(); })}">
<span class="material-symbols-outlined text-[18px]">edit_location</span>
<span>Changer de zone</span>
</button>
<button class="px-md py-xs rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant font-label-md text-label-md transition-colors flex items-center justify-center gap-xs" type="button" data-click="${vm.act(($event) => { vm.openEdit(); })}">
<span class="material-symbols-outlined text-[18px]">edit_location_alt</span>
<span>Modifier la zone principale</span>
</button>
</div>
</div>
</div>

<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-md mb-lg">
<div>
<h3 class="font-title text-title font-bold text-on-surface">Toutes mes zones d'intervention</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant">Gérez votre disponibilité géographique et vos options de relève.</p>
</div>

<div class="flex flex-wrap items-center gap-xs">

<div class="relative min-w-[240px]">
<span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-[18px] text-outline">search</span>
<input class="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline text-body-sm font-body-sm pl-9 pr-sm py-xs rounded-lg focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="locationSearchInput" name="location_q" placeholder="Rechercher une zone..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); })}">
</div>

<div class="flex items-center gap-xxs bg-surface-container-lowest p-[3px] rounded-lg shadow-sm flex-wrap">
<button class="city-filter-btn px-sm py-[4px] rounded-md font-label-sm text-label-sm font-medium text-on-surface-variant hover:text-on-surface transition-all${(vm.cityFilter === '') ? ' bg-primary' : ''}${(vm.cityFilter === '') ? ' text-on-primary' : ''}${(vm.cityFilter === '') ? ' font-semibold' : ''}" type="button" data-click="${vm.act(($event) => { vm.cityFilter = ''; })}">
          Toutes (${vm.items.length})
        </button>
${vm.each(vm.communes()).map((c, $index) => html`
<button class="city-filter-btn px-sm py-[4px] rounded-md font-label-sm text-label-sm font-medium text-on-surface-variant hover:text-on-surface transition-all${(vm.cityFilter === c) ? ' bg-primary' : ''}${(vm.cityFilter === c) ? ' text-on-primary' : ''}${(vm.cityFilter === c) ? ' font-semibold' : ''}" type="button" data-click="${vm.act(($event) => { vm.cityFilter = c; })}">
          ${c} (${vm.cityCount(c)})
        </button>
`)}
</div>
</div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg mb-2xl" id="locations-grid">
${vm.each(vm.filtered()).length ? vm.each(vm.filtered()).map((l, $index) => html`
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
<div>
<div class="flex items-start justify-between gap-sm mb-xs">
<div>
<span class="font-caption text-caption uppercase tracking-wider text-outline">${l.city}</span>
<h4 class="font-title text-title font-bold text-on-surface">${l.district || l.city}</h4>
</div>
${(l.is_primary) ? html`
<span class="px-xs py-[2px] rounded-full bg-primary-fixed text-on-primary-fixed font-caption font-bold">Principale</span>
` : ''}
</div>
</div>
<div class="mt-lg pt-sm flex items-center justify-between gap-xs">
${(!l.is_primary) ? html`
<button class="font-label-sm text-on-surface-variant hover:text-primary" type="button" data-click="${vm.act(($event) => { vm.makePrimary(l); })}">Définir comme principale</button>
` : html`
<span class="font-caption text-primary font-semibold">Zone principale</span>
`}
<div class="flex items-center gap-xxs">
<button class="p-xs rounded-lg hover:bg-surface-container-high text-outline" type="button" title="Modifier" aria-label="Modifier la zone" data-click="${vm.act(($event) => { vm.openEdit(l); })}">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-xs rounded-lg hover:bg-error-container text-outline" type="button" title="Supprimer" aria-label="Supprimer la zone" data-click="${vm.act(($event) => { vm.remove(l); })}">
<span class="material-symbols-outlined text-[18px]">delete</span>
</button>
</div>
</div>
</div>
`) : html`
<p class="col-span-full p-lg rounded-xl bg-surface-container-lowest">Aucune zone. Ajoutez votre première commune d'intervention.</p>
`}
</div>

<div class="p-lg rounded-2xl bg-surface-container-lowest shadow-sm mb-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
<div class="flex items-start gap-md">
<div class="w-10 h-10 rounded-xl bg-surface-container-high text-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div class="flex flex-col">
<h4 class="font-label-md text-label-md font-bold text-on-surface">Règle d'affectation des demandes ProcheArtisan</h4>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-xxs max-w-3xl">
          ProcheArtisan met en avant votre profil auprès des particuliers résidant exclusivement dans ces secteurs géographiques. La suppression ou modification d'une zone n'affecte en rien vos demandes passées, vos avis certifiés ou l'historique de vos réalisations.
        </p>
</div>
</div>
<div class="shrink-0 hidden">
<button class="text-primary hover:text-primary-container font-label-sm text-label-sm font-semibold flex items-center gap-xs" type="button">
<span>Spécifications API</span>
<span class="material-symbols-outlined text-[16px] transition-transform" id="api-toggle-icon">expand_more</span>
</button>
</div>
</div>

<div class="hidden mb-2xl p-lg rounded-xl bg-surface-container-low transition-all" id="api-docs-panel">
<div class="flex items-center justify-between mb-sm">
<span class="font-label-sm text-label-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px] text-outline">terminal</span>
        Endpoints API Artisan Locations (Sanctum Auth)
      </span>
<span class="px-xs py-[2px] rounded bg-surface-container-high text-on-surface-variant font-caption text-caption">JSON / RESTful</span>
</div>
<div class="space-y-xs font-mono text-[12px] text-on-surface">
<div class="flex items-center gap-sm p-xs rounded bg-surface-container-lowest">
<span class="px-xs py-[2px] rounded bg-primary-fixed text-on-primary-fixed font-bold text-[10px]">GET</span>
<span class="text-on-surface">/api/artisan/locations</span>
<span class="text-outline text-[11px] ml-auto">Liste toutes les zones déclarées de l'artisan</span>
</div>
<div class="flex items-center gap-sm p-xs rounded bg-surface-container-lowest">
<span class="px-xs py-[2px] rounded bg-secondary-fixed text-on-secondary-fixed font-bold text-[10px]">POST</span>
<span class="text-on-surface">/api/artisan/locations</span>
<span class="text-outline text-[11px] ml-auto">Ajout d'un nouveau périmètre d'intervention</span>
</div>
<div class="flex items-center gap-sm p-xs rounded bg-surface-container-lowest">
<span class="px-xs py-[2px] rounded bg-tertiary-fixed text-on-tertiary-fixed font-bold text-[10px]">PATCH</span>
<span class="text-on-surface">/api/artisan/locations/&#123;id&#125;/primary</span>
<span class="text-outline text-[11px] ml-auto">Bascule de la zone principale (atomique)</span>
</div>
<div class="flex items-center gap-sm p-xs rounded bg-surface-container-lowest">
<span class="px-xs py-[2px] rounded bg-error-container text-on-error-container font-bold text-[10px]">DELETE</span>
<span class="text-on-surface">/api/artisan/locations/&#123;id&#125;</span>
<span class="text-outline text-[11px] ml-auto">Déréférencement d'un quartier</span>
</div>
</div>
</div>

<div class="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 backdrop-blur-sm p-md${(!vm.showAdd) ? ' hidden' : ''}" id="add-location-modal">
<div class="relative w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">

<div class="px-xl pt-xl pb-md flex items-center justify-between">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-[22px]">add_location</span>
</div>
<div>
<h3 class="font-title text-title font-bold text-on-surface">${vm.modalTitle()}</h3>
<p class="font-caption text-caption text-on-surface-variant">${vm.modalSubtitle()}</p>
</div>
</div>
<button class="p-xs rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors" id="btn-close-modal" type="button" data-click="${vm.act(($event) => { vm.closeModal(); })}">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>

<form class="px-xl py-md flex flex-col gap-md" id="form-add-zone" data-submit="${vm.act(($event) => { vm.save(); })}">
${(vm.error) ? html`
<p class="font-body-sm text-error">${vm.error}</p>
` : ''}

<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm font-semibold text-on-surface" for="city-select">Commune / Ville *</label>
<div class="relative">
<select class="w-full h-11 px-sm bg-surface-container-lowest text-on-surface rounded-lg" id="city-select" required name="city" data-value="${vm.city ?? ''}" data-change="${vm.act(($event) => { vm.city = vm.typed(vm.city, $event.target.value); })}">
<option disabled value="">Sélectionnez une commune</option>
${vm.each(vm.cities).map((c, $index) => html`
<option value="${c}">${c}</option>
`)}
</select>
<span class="material-symbols-outlined absolute right-sm top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">arrow_drop_down</span>
</div>
</div>

<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm font-semibold text-on-surface" for="district-select">Arrondissement / Quartier *</label>
<div class="relative">
<input class="w-full h-11 px-sm bg-surface-container-lowest text-on-surface rounded-lg" id="district-select" name="district" placeholder="Quartier (facultatif)" data-value="${vm.district ?? ''}" data-input="${vm.act(($event) => { vm.district = vm.typed(vm.district, $event.target.value); })}">
<span class="material-symbols-outlined absolute right-sm top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">arrow_drop_down</span>
</div>
</div>

<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm font-semibold text-on-surface">Rayon de déplacement immédiat</label>
<div class="grid grid-cols-5 gap-xxs mt-xxs">
<label class="cursor-pointer">
<input class="peer sr-only" name="modal-radius" type="radio" value="commune">
<div class="h-9 flex items-center justify-center rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                Commune
              </div>
</label>
<label class="cursor-pointer">
<input class="peer sr-only" name="modal-radius" type="radio" value="5km">
<div class="h-9 flex items-center justify-center rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                5 km
              </div>
</label>
<label class="cursor-pointer">
<input class="peer sr-only" checked="" name="modal-radius" type="radio" value="10km">
<div class="h-9 flex items-center justify-center rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                10 km
              </div>
</label>
<label class="cursor-pointer">
<input class="peer sr-only" name="modal-radius" type="radio" value="15km">
<div class="h-9 flex items-center justify-center rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                15 km
              </div>
</label>
<label class="cursor-pointer">
<input class="peer sr-only" name="modal-radius" type="radio" value="20km">
<div class="h-9 flex items-center justify-center rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm peer-checked:bg-primary peer-checked:text-on-primary transition-all">
                20 km
              </div>
</label>
</div>
</div>

<label class="flex items-start gap-sm cursor-pointer p-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors">
<input class="mt-[2px] w-4 h-4 rounded text-primary focus:ring-primary" id="set-as-primary" name="is_primary" type="checkbox" ${vm.is_primary ? html`checked` : ''} data-change="${vm.act(($event) => { vm.is_primary = $event.target.checked; })}">
<div class="flex flex-col">
<span class="font-label-md text-label-md font-semibold text-on-surface">Définir comme zone principale d'intervention</span>
<span class="font-caption text-caption text-on-surface-variant">Remplacera la zone principale actuelle sur votre profil public.</span>
</div>
</label>

<div class="flex items-center gap-xs text-on-surface-variant font-caption text-caption">
<span class="material-symbols-outlined text-[16px] text-outline">verified</span>
<span>Règle anti-doublon : une zone déjà enregistrée ne peut être dupliquée.</span>
</div>

<div class="pt-sm flex items-center justify-end gap-sm">
<button class="px-lg py-sm rounded-lg hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors" id="btn-cancel-modal" type="button" data-click="${vm.act(($event) => { vm.closeModal(); })}">
            Annuler
          </button>
<button class="px-lg py-sm rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all shadow-sm" type="submit">
            ${vm.submitLabel()}
          </button>
</div>
</form>
</div>
</div>

${(vm.toast) ? html`
<div class="fixed top-20 right-6 z-50 max-w-sm p-md rounded-xl bg-inverse-surface text-inverse-on-surface shadow-xl flex items-center gap-sm">
<span class="material-symbols-outlined text-[20px] text-primary-fixed">check_circle</span>
<span class="font-body-sm text-body-sm font-medium">${vm.toast}</span>
</div>
` : ''}
${(vm.error && !vm.showAdd) ? html`
<p class="fixed bottom-6 right-6 z-50 max-w-sm p-md rounded-xl bg-error-container text-on-error-container shadow-xl">${vm.error}</p>
` : ''}


</div>
</main>`;
