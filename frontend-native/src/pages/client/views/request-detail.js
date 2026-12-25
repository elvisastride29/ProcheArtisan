// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
  <div class="flex flex-col w-full max-w-7xl mx-auto gap-lg mt-lg">
    ${(!vm.loaded && !vm.error) ? html`
      <p class="font-body-md text-secondary">Chargement de la demande…</p>
    ` : (vm.error && !vm.item) ? html`
      <section class="bg-surface-container-lowest rounded-xl border border-error-container p-xl text-center">
        <h1 class="font-title text-on-surface">${vm.error}</h1>
        <a class="inline-flex mt-md h-10 px-md items-center rounded-lg bg-primary text-on-primary font-label-md" href="/client/requests">Retour à mes demandes</a>
      </section>
    ` : (vm.item) ? html`
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
        <a class="inline-flex items-center gap-xs font-label-md text-secondary hover:text-primary" href="/client/requests">
          <span class="material-symbols-outlined text-[18px]">arrow_back</span>
          Retour à mes demandes
        </a>
        <span class=" ${vm.publicationBadgeClass(vm.item)}">${vm.publicationLabel()}</span>
      </div>

      <section class="bg-surface-container-lowest rounded-xl p-md sm:p-lg shadow-sm border border-surface-container-high">
        <div class="flex flex-wrap items-center gap-xs font-caption text-secondary mb-xs">
          <span class="font-mono bg-surface-container px-xs py-xxs rounded-md text-on-surface">#DEM-${vm.item.id}</span>
          <span>Envoyée le ${vm.date(vm.item.created_at, 'd MMMM y à HH:mm')}</span>
        </div>
        <h1 class="font-headline-md text-on-surface tracking-tight">${vm.item.title}</h1>
        <p class="font-body-sm text-secondary mt-xs">${vm.item.service?.name} · ${vm.item.city} ${vm.item.district}</p>
        <p class="font-body-sm text-on-surface-variant mt-sm">${vm.statusContext()}</p>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        <div class="lg:col-span-2 flex flex-col gap-md">
          ${(vm.canCall()) ? html`
            <section class="rounded-xl p-md sm:p-lg bg-primary/5 border border-primary/20">
              <h2 class="font-title text-on-surface mb-xs">Échangez avec ${vm.artisanName()}</h2>
              <p class="font-body-sm text-secondary mb-md">Le règlement se fait en direct, après constat du travail.</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                ${((tel) => (tel ? html`
                  <a class="h-11 inline-flex items-center justify-center gap-xs rounded-lg bg-primary text-on-primary font-label-md" href="${vm.url(tel)}">
                    <span class="material-symbols-outlined">call</span>
                    Appeler
                  </a>
                ` : ''))(vm.phoneHref())}
                ${((wa) => (wa ? html`
                  <a class="h-11 inline-flex items-center justify-center gap-xs rounded-lg bg-surface-container text-on-surface font-label-md" href="${vm.url(wa)}" target="_blank" rel="noopener noreferrer">
                    <span class="material-symbols-outlined">chat</span>
                    WhatsApp
                  </a>
                ` : ''))(vm.whatsappHref())}
              </div>
            </section>
          ` : ''}

          ${(!vm.item.is_open) ? html`
            <div data-keep="chat"></div>
          ` : ''}

          ${(vm.item.artisan_profile) ? html`
            <section class="bg-surface-container-lowest rounded-xl p-md sm:p-lg border border-surface-container-high">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                <div class="flex items-center gap-md">
                  ${(vm.item.artisan_profile.photo_url) ? html`
                    <img class="w-14 h-14 rounded-xl object-cover" alt="${vm.item.artisan_profile.display_name}" src="${vm.url(vm.item.artisan_profile.photo_url)}"/>
                  ` : html`
                    <div class="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">${vm.artisanName().charAt(0)}</div>
                  `}
                  <div>
                    <h3 class="font-title text-on-surface">${vm.artisanName()}</h3>
                    <p class="font-caption text-secondary">${vm.item.artisan_profile.presence_label || 'Présence à confirmer'}</p>
                    ${(vm.item.artisan_profile.verification_status === 'verified') ? html`
                      <p class="font-caption text-primary">Artisan vérifié</p>
                    ` : ''}
                  </div>
                </div>
                <a class="h-10 px-md inline-flex items-center justify-center rounded-lg bg-surface-container font-label-sm" href="/client/artisans/${vm.item.artisan_profile.id}">Voir le profil</a>
              </div>
            </section>
          ` : (vm.isOpen()) ? html`
            <section class="bg-surface-container-lowest rounded-xl p-md border border-surface-container-high">
              <h3 class="font-title text-on-surface">Publication ouverte</h3>
              <p class="font-body-sm text-secondary mt-xs">Aucun artisan n’est encore attribué. Les professionnels concernés peuvent se positionner.</p>
            </section>
          ` : ''}

          <section class="bg-surface-container-lowest rounded-xl p-md sm:p-lg border border-surface-container-high space-y-md">
            <h3 class="font-title text-on-surface">Détails de votre besoin</h3>
            <div>
              <span class="font-caption uppercase tracking-wider text-secondary">Service</span>
              <p class="font-body-sm text-on-surface">${vm.item.service?.name || '—'}</p>
            </div>
            <div>
              <span class="font-caption uppercase tracking-wider text-secondary">Description</span>
              <div class="mt-xs p-md rounded-lg bg-surface-container-low font-body-sm text-on-surface-variant">
                ${vm.item.description || '—'}
                ${(vm.item.has_voice) ? html`
                  <div class="mt-sm"><div data-keep="voice-player"></div></div>
                ` : ''}
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-sm">
              <div class="p-md rounded-lg bg-surface-container-low">
                <span class="font-caption uppercase tracking-wider text-secondary">Lieu</span>
                <p class="font-body-sm text-on-surface">${vm.item.city} ${vm.item.district}</p>
              </div>
              <div class="p-md rounded-lg bg-surface-container-low">
                <span class="font-caption uppercase tracking-wider text-secondary">Créneau</span>
                <p class="font-body-sm text-on-surface">${vm.item.preferred_date || 'À convenir'}</p>
                <p class="font-caption text-secondary">${vm.item.preferred_time || 'Horaire à convenir'}</p>
              </div>
            </div>
            <div>
              <span class="font-caption uppercase tracking-wider text-secondary">Photos (${vm.item.photo_urls.length})</span>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-sm mt-xs">
                ${vm.each(vm.item.photo_urls).length ? vm.each(vm.item.photo_urls).map((url, $index) => html`
                  <img class="w-full aspect-video object-cover rounded-lg bg-surface-container" src="${vm.url(url)}" alt="Photo jointe"/>
                `) : html`
                  <p class="font-caption text-secondary">Aucune photo jointe.</p>
                `}
              </div>
            </div>
          </section>

          <section class="bg-surface-container-lowest rounded-xl p-md sm:p-lg border border-surface-container-high space-y-sm">
            ${(vm.error) ? html`
              <p class="font-body-sm text-error">${vm.error}</p>
            ` : ''}
            ${(vm.item.can_leave_review) ? html`
              <h3 class="font-title text-on-surface">Laisser un avis</h3>
              <select class="h-11 px-sm rounded-lg bg-surface-container-low w-full sm:w-40" name="rating" data-value="${vm.rating ?? ''}" data-change="${vm.act(($event) => { vm.rating = vm.typed(vm.rating, $event.target.value); })}">
                <option value="${5}">5 / 5</option>
                <option value="${4}">4 / 5</option>
                <option value="${3}">3 / 5</option>
                <option value="${2}">2 / 5</option>
                <option value="${1}">1 / 5</option>
              </select>
              <textarea class="w-full min-h-24 p-sm rounded-lg bg-surface-container-low font-body-sm" name="comment" placeholder="Commentaire (facultatif)" data-value="${vm.comment ?? ''}" data-input="${vm.act(($event) => { vm.comment = vm.typed(vm.comment, $event.target.value); })}"></textarea>
              <button class="h-11 px-md rounded-lg bg-primary text-on-primary font-label-md disabled:opacity-60" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.review(); })}">Publier l’avis</button>
            ` : ''}
            ${(vm.item.review) ? html`
              <p class="font-body-sm text-on-surface">Votre avis : ${vm.item.review.rating} / 5${vm.item.review.comment ? ' — ' + vm.item.review.comment : ''}</p>
            ` : ''}
            ${(vm.canCancel()) ? html`
              <div class="pt-sm border-t border-surface-container space-y-sm">
                <input class="w-full h-11 px-sm rounded-lg bg-surface-container-low font-body-sm" name="cancelReason" placeholder="Motif d’annulation (facultatif)" data-value="${vm.cancelReason ?? ''}" data-input="${vm.act(($event) => { vm.cancelReason = vm.typed(vm.cancelReason, $event.target.value); })}"/>
                ${(!vm.confirmCancel) ? html`
                  <button class="h-10 px-md rounded-lg text-error font-label-md" type="button" data-click="${vm.act(($event) => { vm.cancel(); })}">Annuler la demande</button>
                ` : html`
                  <div class="flex flex-wrap gap-sm">
                    <button class="h-10 px-md rounded-lg bg-error text-on-error font-label-md disabled:opacity-60" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.cancel(); })}">Confirmer l’annulation</button>
                    <button class="h-10 px-md rounded-lg bg-surface-container font-label-md" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.confirmCancel = false; })}">Retour</button>
                  </div>
                `}
              </div>
            ` : ''}
          </section>
        </div>

        <aside class="flex flex-col gap-md">
          <section class="bg-surface-container-lowest rounded-xl p-md sm:p-lg border border-surface-container-high">
            <h3 class="font-title text-on-surface mb-md">Suivi</h3>
            ${(vm.item.events?.length) ? html`
              <ol class="space-y-sm">
                ${vm.each(vm.item.events).map((event, $index) => html`
                  <li class="flex items-start gap-sm">
                    <span class="w-2 h-2 mt-1.5 rounded-full bg-primary shrink-0"></span>
                    <div>
                      <p class="font-label-sm text-on-surface">${event.event_label || event.type || event.event_type}</p>
                      <p class="font-caption text-secondary">${vm.date(event.created_at, 'd MMM y HH:mm')}</p>
                      ${(event.comment) ? html`
                        <p class="font-caption text-on-surface-variant">${event.comment}</p>
                      ` : ''}
                    </div>
                  </li>
                `)}
              </ol>
            ` : html`
              <p class="font-body-sm text-secondary">${vm.statusContext()}</p>
            `}
            <div class="mt-md">
              <div class="flex items-center justify-between font-caption text-secondary mb-xxs">
                <span>Avancement</span>
                <span>${vm.progressPercent()}%</span>
              </div>
              <div class="h-2 rounded-full bg-surface-container overflow-hidden">
                <div class="h-full bg-primary rounded-full" style="width:${vm.progressPercent()}%"></div>
              </div>
            </div>
          </section>

          <section class="bg-surface-container-lowest rounded-xl p-md sm:p-lg border border-surface-container-high">
            <h3 class="font-title text-on-surface mb-sm">Vos coordonnées transmises</h3>
            <p class="font-body-sm flex justify-between gap-sm"><span class="text-secondary">Nom</span> <span>${vm.item.client_name_snapshot}</span></p>
            <p class="font-body-sm flex justify-between gap-sm"><span class="text-secondary">Téléphone</span> <span>${vm.item.client_phone_snapshot || '—'}</span></p>
            <p class="font-body-sm flex justify-between gap-sm"><span class="text-secondary">E-mail</span> <span class="truncate">${vm.item.client_email_snapshot || '—'}</span></p>
          </section>
        </aside>
      </div>
    ` : ''}
  </div>
</main>
`;
