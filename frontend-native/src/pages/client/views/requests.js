// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
  <div class="flex flex-col w-full max-w-7xl mx-auto gap-lg">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm bg-surface-container-low px-lg py-sm rounded-xl mt-lg">
      <div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary">
        <span class="font-semibold text-on-surface-variant">Activité</span>
        <span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
        <span class="font-semibold text-primary">Demandes</span>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-md pb-sm border-b border-surface-container-high">
      <div class="flex flex-col gap-xxs">
        <div class="flex items-center gap-sm">
          <span class="p-xs rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
            <span class="material-symbols-outlined text-headline-sm">assignment</span>
          </span>
          <h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Mes demandes</h1>
        </div>
        <p class="font-body-md text-body-md text-secondary max-w-2xl">Suivez vos publications, les réponses des artisans et vos échanges.</p>
      </div>
      <div class="flex flex-wrap items-center gap-sm">
        <a class="h-10 px-md rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-highest font-label-md text-label-md flex items-center gap-xs shadow-sm" href="/client/search">
          <span class="material-symbols-outlined text-lg">search</span>
          <span>Trouver un artisan</span>
        </a>
        <a class="h-10 px-md rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md flex items-center gap-xs shadow-sm" href="/client/requests/new">
          <span class="material-symbols-outlined text-lg">add</span>
          <span>Publier une demande</span>
        </a>
      </div>
    </div>

    ${(!vm.loaded && !vm.error) ? html`
      <section class="grid grid-cols-2 xl:grid-cols-4 gap-md">
        ${vm.each([1,2,3,4]).map((i, $index) => html`
          <div class="bg-surface-container-lowest p-md rounded-xl shadow-sm h-28 animate-pulse"></div>
        `)}
      </section>
    ` : (!vm.error) ? html`
      <section class="grid grid-cols-2 xl:grid-cols-4 gap-md">
        <button class="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-surface-container-high text-left hover:shadow-md transition-shadow" type="button" data-click="${vm.act(($event) => { vm.setFilter('pending'); })}">
          <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">En attente</span>
          <div class="font-display text-display text-on-surface leading-tight mt-xs">${vm.count('pending')}</div>
        </button>
        <button class="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-surface-container-high text-left hover:shadow-md transition-shadow" type="button" data-click="${vm.act(($event) => { vm.setFilter('accepted'); })}">
          <span class="font-caption text-caption uppercase tracking-wider text-primary font-semibold">Acceptées</span>
          <div class="font-display text-display text-on-surface leading-tight mt-xs">${vm.count('accepted')}</div>
        </button>
        <button class="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-surface-container-high text-left hover:shadow-md transition-shadow" type="button" data-click="${vm.act(($event) => { vm.setFilter('completed'); })}">
          <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Terminées</span>
          <div class="font-display text-display text-on-surface leading-tight mt-xs">${vm.count('completed')}</div>
        </button>
        <button class="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-surface-container-high text-left hover:shadow-md transition-shadow" type="button" data-click="${vm.act(($event) => { vm.setFilter('cancelled'); })}">
          <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Annulées</span>
          <div class="font-display text-display text-on-surface leading-tight mt-xs">${vm.count('cancelled')}</div>
        </button>
      </section>
    ` : ''}

    <section class="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-surface-container-high flex flex-col gap-md">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-md">
        <div class="relative flex-1 min-w-[240px]">
          <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">search</span>
          <input class="w-full h-11 pl-10 pr-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Rechercher une demande…" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}"/>
        </div>
        <div class="flex flex-wrap items-center gap-sm">
          <select class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-label-md focus:outline-none focus:ring-2 focus:ring-primary" data-value="${vm.filter ?? ''}" data-change="${vm.act(($event) => { vm.filter = vm.typed(vm.filter, $event.target.value); vm.onFilterChange(); })}">
            <option value="all">Tous les statuts</option>
            <option value="pending">En attente</option>
            <option value="accepted">Acceptées</option>
            <option value="completed">Terminées</option>
            <option value="rejected">Refusées</option>
            <option value="cancelled">Annulées</option>
          </select>
          <select class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-label-md focus:outline-none focus:ring-2 focus:ring-primary" data-value="${vm.period ?? ''}" data-change="${vm.act(($event) => { vm.period = vm.typed(vm.period, $event.target.value); vm.onFilterChange(); })}">
            <option value="all">Toutes les périodes</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois-ci</option>
            <option value="quarter">3 derniers mois</option>
          </select>
          <button class="h-11 px-md rounded-lg bg-surface-container text-on-surface-variant font-label-sm" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">Réinitialiser</button>
        </div>
      </div>
    </section>

    ${(!vm.loaded && !vm.error) ? html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-xl text-secondary">Chargement des demandes…</section>
    ` : (vm.error) ? html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-error-container p-xl text-center">
        <h3 class="font-title text-title font-bold text-on-surface">Impossible de charger vos demandes</h3>
        <p class="font-body-sm text-secondary mt-xs">${vm.error}</p>
        <button class="mt-md h-10 px-md rounded-lg bg-primary text-on-primary font-label-md" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">Réessayer</button>
      </section>
    ` : (vm.all.length === 0) ? html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-xl text-center">
        <span class="material-symbols-outlined text-[40px] text-primary">post_add</span>
        <h3 class="font-title text-title font-bold text-on-surface mt-sm">Aucune demande pour le moment</h3>
        <p class="font-body-sm text-secondary mt-xs max-w-lg mx-auto">Publiez un besoin sur la plateforme ou envoyez une demande à un artisan précis.</p>
        <div class="mt-md flex flex-wrap justify-center gap-sm">
          <a class="h-11 px-lg inline-flex items-center rounded-lg bg-primary text-on-primary font-label-md font-semibold" href="/client/requests/new">Publier une demande</a>
          <a class="h-11 px-lg inline-flex items-center rounded-lg bg-surface-container text-on-surface font-label-md font-semibold" href="/client/search">Trouver un artisan</a>
        </div>
      </section>
    ` : (vm.requests.length === 0) ? html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-xl text-center">
        <h3 class="font-title text-title font-bold text-on-surface">Aucun résultat</h3>
        <p class="font-body-sm text-secondary mt-xs">Aucune demande ne correspond aux filtres sélectionnés.</p>
        <button class="mt-md h-10 px-md rounded-lg bg-surface-container font-label-md" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">Réinitialiser les filtres</button>
      </section>
    ` : html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high overflow-hidden">
        <div class="hidden md:block overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-container-low border-b border-surface-container font-label-sm text-label-sm uppercase tracking-wider text-outline">
                <th class="py-sm px-lg">Artisan</th>
                <th class="py-sm px-lg">Besoin</th>
                <th class="py-sm px-lg">Date</th>
                <th class="py-sm px-lg whitespace-nowrap">Statut</th>
                <th class="py-sm px-lg text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${vm.each(vm.requests).map((r, $index) => html`
                <tr class="border-b border-surface-container hover:bg-surface-container-low/60 cursor-pointer" data-click="${vm.act(($event) => { vm.openDetail(r); })}">
                  <td class="py-md px-lg">
                    <div class="font-label-md font-semibold text-on-surface">${vm.artisanName(r)}</div>
                    <div class="font-caption text-caption text-secondary">${r.service?.name || 'Service'} · ${r.city}</div>
                  </td>
                  <td class="py-md px-lg">
                    <div class="font-label-md font-semibold text-on-surface">${r.title}</div>
                    <div class="font-caption text-caption text-secondary truncate max-w-xs">${r.description}</div>
                  </td>
                  <td class="py-md px-lg whitespace-nowrap">
                    <div class="font-body-sm text-on-surface">${vm.formatDate(r.created_at)}</div>
                    <div class="font-caption text-caption text-secondary">#DEM-${r.id}</div>
                  </td>
                  <td class="py-md px-lg">
                    <span class=" ${vm.publicationBadgeClass(r)}">${vm.publicationLabel(r)}</span>
                  </td>
                  <td class="py-md px-lg text-right" data-click="${vm.act(($event) => { $event.stopPropagation(); })}">
                    <div class="flex items-center justify-end gap-xxs">
                      <a class="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary" href="/client/requests/${r.id}" title="Voir le détail" aria-label="Voir le détail">
                        <span class="material-symbols-outlined text-[18px]">visibility</span>
                      </a>
                      ${(r.can_leave_review) ? html`
                        <a class="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary" href="/client/requests/${r.id}" title="Laisser un avis" aria-label="Laisser un avis">
                          <span class="material-symbols-outlined text-[18px]">star</span>
                        </a>
                      ` : ''}
                      ${(vm.canCancel(r)) ? html`
                        <button class="w-9 h-9 inline-flex items-center justify-center rounded-lg text-error hover:bg-error-container" type="button" title="Annuler la demande" aria-label="Annuler la demande" data-click="${vm.act(($event) => { vm.openCancel(r, $event); })}">
                          <span class="material-symbols-outlined text-[18px]">cancel</span>
                        </button>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `)}
            </tbody>
          </table>
        </div>
        <div class="md:hidden divide-y divide-surface-container">
          ${vm.each(vm.requests).map((r, $index) => html`
            <article class="p-md flex flex-col gap-sm" data-click="${vm.act(($event) => { vm.openDetail(r); })}">
              <div class="flex items-start justify-between gap-sm">
                <div class="min-w-0">
                  <h3 class="font-label-md font-bold text-on-surface">${r.title}</h3>
                  <p class="font-caption text-caption text-secondary">${vm.artisanName(r)} · ${r.service?.name}</p>
                </div>
                <span class=" ${vm.publicationBadgeClass(r)}">${vm.publicationLabel(r)}</span>
              </div>
              <div class="flex items-center justify-between gap-sm" data-click="${vm.act(($event) => { $event.stopPropagation(); })}">
                <span class="font-caption text-caption text-secondary">${vm.formatDate(r.created_at)}</span>
                <div class="flex items-center gap-xxs">
                  <a class="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-primary text-on-primary" href="/client/requests/${r.id}" title="Voir le détail" aria-label="Voir le détail">
                    <span class="material-symbols-outlined text-[18px]">visibility</span>
                  </a>
                  ${(vm.canCancel(r)) ? html`
                    <button class="w-9 h-9 inline-flex items-center justify-center rounded-lg text-error bg-error-container/40" type="button" title="Annuler la demande" aria-label="Annuler la demande" data-click="${vm.act(($event) => { vm.openCancel(r, $event); })}">
                      <span class="material-symbols-outlined text-[18px]">cancel</span>
                    </button>
                  ` : ''}
                </div>
              </div>
            </article>
          `)}
        </div>
        ${(vm.lastPage() > 1) ? html`
          <div class="flex items-center justify-between gap-sm px-md py-sm border-t border-surface-container">
            <button class="h-9 px-sm rounded-lg bg-surface-container font-label-sm disabled:opacity-50" type="button" ${(vm.page <= 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page - 1); })}">Précédent</button>
            <span class="font-caption text-secondary">Page ${vm.page} / ${vm.lastPage()}</span>
            <button class="h-9 px-sm rounded-lg bg-surface-container font-label-sm disabled:opacity-50" type="button" ${(vm.page >= vm.lastPage()) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page + 1); })}">Suivant</button>
          </div>
        ` : ''}
      </section>
    `}

    <aside class="p-md rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
      <p class="font-body-sm text-on-surface-variant"><strong class="text-on-surface">Mise en relation directe :</strong> ProcheArtisan ne gère pas le paiement des prestations.</p>
      <a class="font-label-md text-primary font-semibold shrink-0" href="/comment-ca-marche">Comment ça marche</a>
    </aside>
  </div>
</main>

${(vm.cancelling) ? html`
  <div class="fixed inset-0 z-50 flex items-center justify-center p-md bg-on-surface/40 backdrop-blur-sm">
    <div class="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-xl p-xl flex flex-col gap-md">
      <h2 class="font-title text-title font-bold text-on-surface">Annuler cette demande ?</h2>
      <p class="font-body-sm text-secondary">${vm.cancelling.title} · ${vm.artisanName(vm.cancelling)}</p>
      <div class="flex items-center justify-end gap-sm">
        <button class="h-10 px-md rounded-lg text-on-surface-variant font-label-md" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.closeCancel(); })}">Retour</button>
        <button class="h-10 px-md rounded-lg bg-error text-on-error font-label-md font-semibold disabled:opacity-60" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.confirmCancel(); })}">Oui, annuler</button>
      </div>
    </div>
  </div>
` : ''}

${(vm.toast) ? html`
  <div class="fixed bottom-6 right-6 bg-on-surface text-surface px-md py-sm rounded-xl shadow-lg font-label-sm z-50">${vm.toast}</div>
` : ''}
`;
