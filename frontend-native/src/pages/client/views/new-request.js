// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
  <div class="flex flex-col w-full max-w-7xl mx-auto gap-lg">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm bg-surface-container-low px-lg py-sm rounded-xl mt-lg">
      <div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary">
        <span class="font-semibold text-on-surface-variant">Activité</span>
        <span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
        <a class="font-semibold text-on-surface-variant hover:text-primary" href="/client/requests">Demandes</a>
        <span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
        <span class="font-semibold text-primary">Nouvelle demande</span>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-md pb-sm border-b border-surface-container-high">
      <div class="flex flex-col gap-xxs">
        <div class="flex items-center gap-sm">
          <span class="p-xs rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
            <span class="material-symbols-outlined text-headline-sm">post_add</span>
          </span>
          <h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            ${vm.isDirect ? 'Envoyer une demande' : 'Publier une demande'}
          </h1>
        </div>
        <p class="font-body-md text-body-md text-secondary max-w-2xl">
          ${vm.isDirect
            ? 'Décrivez votre besoin pour permettre à l’artisan de vous répondre précisément.'
            : 'Publiez votre besoin sur la plateforme. Les artisans concernés pourront consulter la demande et se positionner.'}
        </p>
      </div>
    </div>

    ${(vm.created) ? html`
      <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-xl max-w-3xl mx-auto w-full text-center">
        <div class="w-16 h-16 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mx-auto mb-md">
          <span class="material-symbols-outlined text-[32px]">check_circle</span>
        </div>
        <h2 class="font-headline-md text-headline-md text-on-surface">
          ${vm.created.visibility === 'open' ? 'Demande envoyée pour validation' : 'Demande envoyée'}
        </h2>
        <p class="font-body-md text-body-md text-secondary mt-xs max-w-lg mx-auto">
          Votre demande « ${vm.created.title} » a bien été enregistrée.
          ${vm.created.visibility === 'open'
            ? 'Elle est en attente de validation par l’administrateur. Elle ne sera diffusée aux artisans qu’après approbation.'
            : 'L’artisan sélectionné a été notifié.'}
        </p>
        <div class="mt-lg flex flex-col sm:flex-row items-center justify-center gap-sm">
          <a class="h-11 px-lg inline-flex items-center justify-center rounded-lg bg-primary text-on-primary font-label-md font-semibold shadow-sm" href="/client/requests/${vm.created.id}">Voir la demande</a>
          <button class="h-11 px-lg inline-flex items-center justify-center rounded-lg bg-surface-container text-on-surface font-label-md font-semibold" type="button" data-click="${vm.act(($event) => { vm.resetForm(); })}">Publier une autre demande</button>
        </div>
      </section>
    ` : html`
      ${(vm.error) ? html`
        <div class="p-md rounded-xl bg-error-container/40 text-on-error-container font-body-sm">${vm.error}</div>
      ` : ''}
      ${(vm.artisanLoading || vm.catalogLoading) ? html`
        <div class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-xl text-secondary">Chargement du formulaire…</div>
      ` : html`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          <form class="lg:col-span-8 flex flex-col gap-lg" data-submit="${vm.act(($event) => { vm.submit(); })}">
            ${(vm.artisan) ? html`
              <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                <div class="flex items-center gap-md">
                  <img class="w-14 h-14 rounded-xl object-cover ring-1 ring-outline-variant" alt="${vm.artisan.display_name}" src="${vm.url(vm.artisan.photo_url || 'assets/logo.svg')}"/>
                  <div>
                    <h2 class="font-title text-title font-bold text-on-surface">${vm.artisan.display_name}</h2>
                    <p class="font-body-sm text-secondary">${vm.artisan.category?.name} · ${vm.artisan.primary_location?.city || 'Bénin'}</p>
                  </div>
                </div>
                <a class="h-10 px-md inline-flex items-center rounded-lg bg-surface-container text-on-surface font-label-sm font-semibold" href="/client/artisans/${vm.artisan.id}">Voir le profil</a>
              </section>
            ` : ''}

            <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col gap-md">
              <div class="flex items-center gap-sm">
                <span class="w-7 h-7 rounded-full bg-primary-container text-on-primary-container font-label-sm font-bold flex items-center justify-center">1</span>
                <h3 class="font-title text-title font-bold text-on-surface">${vm.isDirect ? 'Quel service souhaitez-vous ?' : 'Métier et besoin'}</h3>
              </div>
              ${(!vm.isDirect) ? html`
                <label class="flex flex-col gap-xxs">
                  <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Métier / catégorie</span>
                  <select class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" data-value="${vm.form.category_id ?? ''}" data-change="${vm.act(($event) => { vm.form.category_id = vm.typed(vm.form.category_id, $event.target.value); vm.onCategoryChange(); })}">
                    <option value="">Choisir un métier</option>
                    ${vm.each(vm.categories).map((c, $index) => html`
                      <option value="${c.id}">${c.name}</option>
                    `)}
                  </select>
                </label>
              ` : ''}
              <label class="flex flex-col gap-xxs">
                <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Service recherché</span>
                <select class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" data-value="${vm.form.service_id ?? ''}" data-change="${vm.act(($event) => { vm.form.service_id = vm.typed(vm.form.service_id, $event.target.value); })}">
                  <option value="">Choisir un service</option>
                  ${(vm.artisan) ? html`
                    ${vm.each(vm.artisan.services).map((s, $index) => html`
                      ${(s.is_active) ? html`
                        <option value="${s.service.id}">${s.service.name}</option>
                      ` : ''}
                    `)}
                  ` : html`
                    ${vm.each(vm.services).map((s, $index) => html`
                      <option value="${s.id}">${s.name}</option>
                    `)}
                  `}
                </select>
              </label>
              <label class="flex flex-col gap-xxs">
                <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Titre de la demande</span>
                <input class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Ex. Fuite sous l’évier de la cuisine" data-value="${vm.form.title ?? ''}" data-input="${vm.act(($event) => { vm.form.title = vm.typed(vm.form.title, $event.target.value); })}"/>
              </label>
            </section>

            <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col gap-md">
              <div class="flex items-center gap-sm">
                <span class="w-7 h-7 rounded-full bg-primary-container text-on-primary-container font-label-sm font-bold flex items-center justify-center">2</span>
                <h3 class="font-title text-title font-bold text-on-surface">Description détaillée</h3>
              </div>
              <label class="flex flex-col gap-xxs">
                <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Votre besoin</span>
                <textarea class="min-h-32 p-sm rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" maxlength="5000" placeholder="Expliquez précisément les travaux à réaliser, le contexte et toute contrainte utile." data-value="${vm.form.description ?? ''}" data-input="${vm.act(($event) => { vm.form.description = vm.typed(vm.form.description, $event.target.value); })}"></textarea>
              </label>
              <div>
                <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Message vocal (optionnel)</span>
                <div class="mt-xs">
                  <div class="shrink-0" data-keep="recorder"></div>
                </div>
              </div>
            </section>

            <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col gap-md">
              <div class="flex items-center gap-sm">
                <span class="w-7 h-7 rounded-full bg-primary-container text-on-primary-container font-label-sm font-bold flex items-center justify-center">3</span>
                <h3 class="font-title text-title font-bold text-on-surface">Localisation et date</h3>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <label class="flex flex-col gap-xxs">
                  <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Ville / zone</span>
                  <input class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Cotonou" data-value="${vm.form.city ?? ''}" data-input="${vm.act(($event) => { vm.form.city = vm.typed(vm.form.city, $event.target.value); })}"/>
                </label>
                <label class="flex flex-col gap-xxs">
                  <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Quartier ou repère</span>
                  <input class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Ex. Akpakpa, près du marché" data-value="${vm.form.district ?? ''}" data-input="${vm.act(($event) => { vm.form.district = vm.typed(vm.form.district, $event.target.value); })}"/>
                </label>
                <label class="flex flex-col gap-xxs">
                  <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Date souhaitée</span>
                  <input class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" type="date" data-value="${vm.form.preferred_date ?? ''}" data-input="${vm.act(($event) => { vm.form.preferred_date = vm.typed(vm.form.preferred_date, $event.target.value); })}"/>
                </label>
                <label class="flex flex-col gap-xxs">
                  <span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Heure (optionnel)</span>
                  <input class="h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" type="time" data-value="${vm.form.preferred_time ?? ''}" data-input="${vm.act(($event) => { vm.form.preferred_time = vm.typed(vm.form.preferred_time, $event.target.value); })}"/>
                </label>
              </div>
            </section>

            <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col gap-md">
              <div class="flex items-center gap-sm">
                <span class="w-7 h-7 rounded-full bg-surface-container-high text-on-surface font-label-sm font-bold flex items-center justify-center">4</span>
                <h3 class="font-title text-title font-bold text-on-surface">Photos (optionnel)</h3>
              </div>
              <p class="font-body-sm text-secondary">Ajoutez jusqu’à 5 photos pour aider l’artisan à comprendre le besoin. JPG, PNG ou WEBP, 2 Mo max.</p>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-sm">
                ${vm.each(vm.previews).map((p, $index) => html`
                  <div class="relative rounded-xl overflow-hidden border border-outline-variant/30 aspect-square bg-surface-container">
                    <img class="w-full h-full object-cover" alt="${p.name}" src="${vm.url(p.url)}"/>
                    <button class="absolute top-xs right-xs w-8 h-8 rounded-full bg-on-surface/70 text-surface flex items-center justify-center" type="button" aria-label="Supprimer la photo" data-click="${vm.act(($event) => { vm.removePhoto(p.name); })}">
                      <span class="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                `)}
                ${(vm.photos.length < 5) ? html`
                  <label class="border-2 border-dashed border-outline-variant rounded-xl aspect-square flex flex-col items-center justify-center text-center cursor-pointer bg-surface-container-low hover:bg-primary/5 transition-colors">
                    <span class="material-symbols-outlined text-outline text-[28px]">add_photo_alternate</span>
                    <span class="font-label-sm text-secondary mt-xxs">Ajouter</span>
                    <input class="sr-only" accept="image/jpeg,image/png,image/webp" type="file" multiple data-change="${vm.act(($event) => { vm.onPhotos($event); })}"/>
                  </label>
                ` : ''}
              </div>
            </section>

            <div class="lg:hidden">
              <button class="w-full h-12 rounded-lg bg-primary text-on-primary font-label-md font-semibold shadow-sm disabled:opacity-60" type="submit" ${(vm.loading) ? html`disabled` : ''}>
                ${vm.loading ? 'Publication…' : (vm.isDirect ? 'Envoyer la demande' : 'Publier la demande')}
              </button>
            </div>
          </form>

          <aside class="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-md">
            <div class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col gap-md">
              <h3 class="font-label-md font-bold text-on-surface uppercase tracking-wider">Récapitulatif</h3>
              <div class="flex flex-col gap-sm font-body-sm">
                <div>
                  <span class="text-secondary block">Destinataire</span>
                  <span class="font-semibold text-on-surface">${vm.isDirect ? vm.artisan?.display_name : 'Artisans concernés'}</span>
                </div>
                <div>
                  <span class="text-secondary block">Métier</span>
                  <span class="font-semibold text-on-surface">${vm.selectedCategoryName()}</span>
                </div>
                <div>
                  <span class="text-secondary block">Service</span>
                  <span class="font-semibold text-primary">${vm.selectedServiceName()}</span>
                </div>
                <div>
                  <span class="text-secondary block">Zone</span>
                  <span class="font-semibold text-on-surface">${vm.form.city || '—'} ${vm.form.district}</span>
                </div>
                <div>
                  <span class="text-secondary block">Date souhaitée</span>
                  <span class="font-semibold text-on-surface">${vm.form.preferred_date || 'À convenir'}</span>
                </div>
                <div>
                  <span class="text-secondary block">Photos</span>
                  <span class="font-semibold text-on-surface">${vm.photos.length} / 5</span>
                </div>
              </div>
              <button class="hidden lg:inline-flex w-full h-12 items-center justify-center rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md font-semibold shadow-sm disabled:opacity-60" type="button" ${(vm.loading) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.submit(); })}">
                ${vm.loading ? 'Publication…' : (vm.isDirect ? 'Envoyer la demande' : 'Publier la demande')}
              </button>
              <p class="font-caption text-caption text-secondary text-center">Aucun paiement n’est exigé sur la plateforme.</p>
            </div>
          </aside>
        </div>
      `}
    `}
  </div>
</main>
`;
