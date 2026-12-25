// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
  <div class="flex flex-col w-full max-w-7xl mx-auto gap-lg">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm bg-surface-container-low px-lg py-sm rounded-xl mt-lg">
      <div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary">
        <span class="font-semibold text-on-surface-variant">Mon activité</span>
        <span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
        <span class="font-semibold text-primary">Demandes disponibles</span>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-md pb-sm border-b border-surface-container-high">
      <div class="flex flex-col gap-xxs">
        <div class="flex items-center gap-sm">
          <span class="p-xs rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
            <span class="material-symbols-outlined text-headline-sm">travel_explore</span>
          </span>
          <h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Demandes disponibles</h1>
        </div>
        <p class="font-body-md text-body-md text-secondary max-w-2xl">
          Consultez les besoins validés qui correspondent à vos métiers. Les artisans Premium sont informés en priorité.
        </p>
      </div>
      <a class="h-10 px-md rounded-lg bg-surface-container text-on-surface font-label-md flex items-center gap-xs shadow-sm" href="/artisan/requests">
        <span class="material-symbols-outlined text-lg">assignment</span>
        <span>Mes demandes</span>
      </a>
    </div>

    ${(!vm.loaded && !vm.error) ? html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-xl text-secondary">Chargement des demandes…</section>
    ` : (vm.error) ? html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-error-container p-xl">
        <p class="text-error font-body-md">${vm.error}</p>
        <button class="mt-md h-10 px-md rounded-lg bg-primary text-on-primary font-label-md" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">Réessayer</button>
      </section>
    ` : (vm.items.length === 0) ? html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-xl text-center">
        <span class="material-symbols-outlined text-[40px] text-primary">hourglass_empty</span>
        <h3 class="font-title text-title font-bold text-on-surface mt-sm">Aucune demande disponible</h3>
        <p class="font-body-sm text-secondary mt-xs max-w-lg mx-auto">Lorsqu’un client publie un besoin correspondant à vos métiers, il apparaîtra ici.</p>
      </section>
    ` : html`
      <section class="grid grid-cols-1 xl:grid-cols-2 gap-md">
        ${vm.each(vm.items).map((r, $index) => html`
          <article class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col gap-md">
            <div class="flex items-start justify-between gap-sm">
              <div>
                <h2 class="font-title text-title font-bold text-on-surface">${r.title}</h2>
                <p class="font-label-sm text-primary font-semibold mt-xxs">${r.service?.category?.name || r.service?.name}</p>
              </div>
              <div class="flex flex-col items-end gap-xxs">
                ${(r.premium_priority || r.is_premium_exclusive) ? html`
                  <span class="inline-flex items-center gap-xxs px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-semibold">Priorité Premium</span>
                ` : ''}
                <span class=" ${vm.statusBadgeClass(r.status)}">${r.is_open ? 'Disponible' : vm.statusLabel(r.status)}</span>
              </div>
            </div>
            <p class="font-body-sm text-on-surface-variant line-clamp-3">${r.description}</p>
            ${(r.photo_urls.length) ? html`
              <div class="flex gap-xs overflow-x-auto">
                ${vm.each(r.photo_urls.slice(0, 3)).map((url, $index) => html`
                  <img class="w-20 h-20 rounded-lg object-cover ring-1 ring-outline-variant shrink-0" src="${vm.url(url)}" alt=""/>
                `)}
              </div>
            ` : ''}
            <div class="grid grid-cols-2 gap-sm font-caption text-caption text-secondary">
              <div class="flex items-center gap-xxs"><span class="material-symbols-outlined text-[16px]">location_on</span>${vm.location(r)}</div>
              <div class="flex items-center gap-xxs"><span class="material-symbols-outlined text-[16px]">event</span>${r.preferred_date ? vm.date(r.preferred_date, 'd MMM y') : 'Date à convenir'}</div>
              <div class="flex items-center gap-xxs"><span class="material-symbols-outlined text-[16px]">schedule</span>Publiée le ${vm.date(r.created_at, 'd MMM y')}</div>
              <div class="flex items-center gap-xxs"><span class="material-symbols-outlined text-[16px]">handyman</span>${r.service?.name}</div>
            </div>
            <a class="h-11 inline-flex items-center justify-center rounded-lg bg-primary text-on-primary font-label-md font-semibold shadow-sm" href="/artisan/requests/${r.id}">Consulter et répondre</a>
          </article>
        `)}
      </section>
    `}
  </div>
</main>
`;
