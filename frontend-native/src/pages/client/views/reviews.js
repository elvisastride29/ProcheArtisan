// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
  <div class="flex flex-col w-full max-w-7xl mx-auto gap-lg mt-lg">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-md pb-sm border-b border-surface-container-high">
      <div>
        <h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Mes avis</h1>
        <p class="font-body-md text-secondary mt-xs max-w-2xl">Les évaluations que vous avez laissées après des prestations terminées.</p>
      </div>
      <a class="h-10 px-md inline-flex items-center gap-xs rounded-lg bg-surface-container font-label-md" href="/client/search">
        <span class="material-symbols-outlined text-lg">search</span>
        Trouver un artisan
      </a>
    </div>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-md">
      <div class="bg-surface-container-lowest p-md rounded-xl border border-surface-container-high">
        <span class="font-caption uppercase tracking-wider text-secondary">Avis publiés</span>
        <div class="font-display text-display text-on-surface mt-xs">${vm.reviews.length}</div>
        <p class="font-caption text-secondary mt-xs">Moyenne ${vm.average()} / 5</p>
      </div>
      <div class="bg-surface-container-lowest p-md rounded-xl border border-surface-container-high">
        <span class="font-caption uppercase tracking-wider text-secondary">En attente d’avis</span>
        <div class="font-display text-display text-on-surface mt-xs">${vm.pending.length}</div>
        <p class="font-caption text-secondary mt-xs">Prestations terminées à évaluer</p>
      </div>
      <div class="bg-surface-container-lowest p-md rounded-xl border border-surface-container-high">
        <span class="font-caption uppercase tracking-wider text-secondary">5 étoiles</span>
        <div class="font-display text-display text-on-surface mt-xs">${vm.countFor(5)}</div>
        <p class="font-caption text-secondary mt-xs">Sur vos avis publiés</p>
      </div>
    </section>

    ${(vm.pending.length) ? html`
      <section class="bg-primary/5 border border-primary/20 rounded-xl p-md sm:p-lg space-y-sm">
        <h2 class="font-title text-on-surface">Prestations à évaluer</h2>
        ${vm.each(vm.pending).map((r, $index) => html`
          <article class="bg-surface-container-lowest rounded-xl p-md border border-surface-container-high flex flex-col md:flex-row md:items-center justify-between gap-sm">
            <div>
              <h3 class="font-label-md font-bold text-on-surface">${r.artisan_profile?.display_name || 'Artisan'}</h3>
              <p class="font-body-sm text-secondary">${r.title}</p>
              <p class="font-caption text-secondary">#DEM-${r.id} · ${r.city}</p>
            </div>
            <a class="h-10 px-md inline-flex items-center justify-center rounded-lg bg-primary text-on-primary font-label-sm font-semibold" href="/client/requests/${r.id}">Laisser un avis</a>
          </article>
        `)}
      </section>
    ` : ''}

    <section class="space-y-md">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-sm">
        <div>
          <h2 class="font-title text-on-surface">Historique de vos avis</h2>
          <p class="font-caption text-secondary">Recherchez par artisan, besoin ou commentaire.</p>
        </div>
        <div class="flex flex-col sm:flex-row gap-sm">
          <select class="h-10 px-sm rounded-lg bg-surface-container-low font-label-sm" data-value="${vm.ratingFilter ?? ''}" data-change="${vm.act(($event) => { vm.ratingFilter = vm.typed(vm.ratingFilter, $event.target.value); })}">
            <option value="${0}">Toutes les notes</option>
            <option value="${5}">5 étoiles (${vm.countFor(5)})</option>
            <option value="${4}">4 étoiles (${vm.countFor(4)})</option>
            <option value="${3}">3 étoiles (${vm.countFor(3)})</option>
            <option value="${2}">2 étoiles (${vm.countFor(2)})</option>
            <option value="${1}">1 étoile (${vm.countFor(1)})</option>
          </select>
          <input class="h-10 px-sm rounded-lg bg-surface-container-low font-body-sm w-full sm:w-64" placeholder="Artisan, métier, mot-clé…" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); })}"/>
        </div>
      </div>

      ${(!vm.loaded && !vm.error) ? html`
        <p class="font-body-sm text-secondary">Chargement des avis…</p>
      ` : (vm.error) ? html`
        <div class="p-xl rounded-xl border border-error-container text-center">
          <p class="font-body-sm">${vm.error}</p>
          <button class="mt-md h-10 px-md rounded-lg bg-primary text-on-primary font-label-md" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">Réessayer</button>
        </div>
      ` : (vm.reviews.length === 0) ? html`
        <div class="p-xl rounded-xl border border-surface-container-high text-center bg-surface-container-lowest">
          <h3 class="font-title text-on-surface">Vous n’avez pas encore publié d’avis</h3>
          <p class="font-body-sm text-secondary mt-xs">Un avis pourra être laissé lorsqu’une demande sera marquée comme terminée.</p>
        </div>
      ` : (vm.filtered().length === 0) ? html`
        <div class="p-xl rounded-xl border border-surface-container-high text-center bg-surface-container-lowest">
          <h3 class="font-title text-on-surface">Aucun avis trouvé</h3>
          <button class="mt-md h-10 px-md rounded-lg bg-surface-container font-label-md" type="button" data-click="${vm.act(($event) => { vm.reset(); })}">Réinitialiser</button>
        </div>
      ` : html`
        <div class="space-y-sm">
          ${vm.each(vm.filtered()).map((rv, $index) => html`
            <article class="bg-surface-container-lowest p-md rounded-xl border border-surface-container-high">
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-sm">
                <div>
                  <h3 class="font-label-md font-bold text-on-surface">${vm.artisanName(rv)}</h3>
                  <p class="font-body-sm text-secondary">${rv.service_request?.title}</p>
                  <span class="font-caption text-secondary">${vm.date(rv.created_at, 'd MMM y')}</span>
                </div>
                <span class="font-label-md font-bold text-primary shrink-0">${rv.rating} / 5</span>
              </div>
              ${(rv.comment) ? html`
                <p class="mt-sm font-body-sm text-on-surface-variant bg-surface-container-low rounded-lg p-sm">${rv.comment}</p>
              ` : ''}
              ${(rv.service_request?.id) ? html`
                <a class="inline-flex mt-sm font-label-sm text-primary" href="/client/requests/${rv.service_request?.id}">Voir la demande</a>
              ` : ''}
            </article>
          `)}
        </div>
      `}
    </section>
  </div>
</main>
`;
